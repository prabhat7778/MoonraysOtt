import crypto from "node:crypto";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import QRCode from "qrcode";
import { SERVER_CONFIG } from "./config.mjs";
import {
  findOrderById,
  findOrderByRequestId,
  findOrderByUtr,
  insertOrder,
  listRecentOrders,
  updateOrderUtr,
} from "./db.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const catalogPath = path.resolve(__dirname, "../src/data/catalog.json");
const distDir = path.resolve(__dirname, "../dist");

const catalogRaw = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
const PLAN_LOOKUP = new Map();
for (const platform of catalogRaw.platforms) {
  for (const plan of platform.plans) {
    PLAN_LOOKUP.set(`${platform.id}:${plan.id}`, { platform, plan });
  }
}

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};

function sendJson(res, status, data) {
  const payload = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(payload);
}

function readJsonBody(req, maxBytes = 32768) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on("data", (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error("Request payload too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      try {
        const text = Buffer.concat(chunks).toString("utf8");
        resolve(text ? JSON.parse(text) : {});
      } catch {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

function cleanOptionalString(val, maxLen = 80) {
  if (typeof val !== "string") return null;
  const trimmed = val.trim().replace(/\s+/g, " ");
  if (!trimmed) return null;
  return trimmed.slice(0, maxLen);
}

function generateOrderId() {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  const rand = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `MR${yy}${mm}${dd}${rand}`;
}

function buildUpiUri(amountInr, orderId) {
  const pa = SERVER_CONFIG.upiId;
  const pn = encodeURIComponent(SERVER_CONFIG.payeeName);
  const am = String(amountInr);
  const tn = encodeURIComponent(orderId);
  return `upi://pay?pa=${pa}&pn=${pn}&am=${am}&cu=INR&tn=${tn}`;
}

async function generateQrDataUrl(upiUri) {
  return QRCode.toDataURL(upiUri, {
    width: 520,
    margin: 2,
    errorCorrectionLevel: "M",
    color: {
      dark: "#111111",
      light: "#ffffff",
    },
  });
}

function buildWhatsappPayload(order, utrNumber) {
  const digits = SERVER_CONFIG.whatsappNumber.replace(/\D/g, "");
  const message = [
    "Hello MoonRays! I have completed my payment and would like to verify my order.",
    "",
    "Order Details:",
    "",
    `* Order ID: ${order.order_id}`,
    `* Product/Combo: ${order.item_summary}`,
    `* Subscription Duration: ${order.duration_summary}`,
    `* Amount Paid: ₹${order.amount_inr}`,
    `* UTR Number: ${utrNumber}`,
    `* UPI ID: ${SERVER_CONFIG.upiId}`,
    "",
    "Please verify my payment and activate my subscription.",
  ].join("\n");

  return {
    whatsappMessage: message,
    whatsappUrl: `https://wa.me/${digits}?text=${encodeURIComponent(message)}`,
  };
}

function resolveAuthoritativeItems(rawItems) {
  if (!Array.isArray(rawItems) || rawItems.length === 0 || rawItems.length > 6) {
    return { error: "Please select between 1 and 6 valid OTT subscriptions." };
  }

  const seenPlatforms = new Set();
  const resolved = [];

  for (const entry of rawItems) {
    if (!entry || typeof entry.platformId !== "string" || typeof entry.planId !== "string") {
      return { error: "Invalid subscription item format." };
    }
    if (seenPlatforms.has(entry.platformId)) {
      return { error: "Duplicate platform in the same order is not allowed." };
    }
    const found = PLAN_LOOKUP.get(`${entry.platformId}:${entry.planId}`);
    if (!found) {
      return { error: `Unknown subscription plan: ${entry.platformId} (${entry.planId}).` };
    }
    seenPlatforms.add(entry.platformId);

    const variantTag = found.plan.variantGroup === "shared"
      ? "Shared"
      : found.plan.variantGroup === "personal"
        ? "On Your Number • 5 Devices"
        : found.platform.activationLabel;

    resolved.push({
      platformId: found.platform.id,
      platformName: found.platform.name,
      planId: found.plan.id,
      durationLabel: found.plan.label,
      variantTag,
      unitPrice: Number(found.plan.price),
    });
  }

  const amountInr = resolved.reduce((sum, item) => sum + item.unitPrice, 0);
  const itemSummary =
    resolved.length === 1
      ? resolved[0].platformName
      : `Combo (${resolved.map((i) => i.platformName).join(" + ")})`;

  const durationSummary =
    resolved.length === 1
      ? `${resolved[0].durationLabel} (${resolved[0].variantTag})`
      : resolved.map((i) => `${i.platformName}: ${i.durationLabel}`).join(" | ");

  return { resolved, amountInr, itemSummary, durationSummary };
}

function serveStaticFile(reqPath, res) {
  if (!fs.existsSync(distDir)) return false;
  const safePath = path.normalize(reqPath === "/" ? "/index.html" : reqPath).replace(/^(\.\.[/\\])+/, "");
  let target = path.join(distDir, safePath);
  if (!target.startsWith(distDir) || !fs.existsSync(target) || fs.statSync(target).isDirectory()) {
    target = path.join(distDir, "index.html");
  }
  const ext = path.extname(target).toLowerCase();
  res.writeHead(200, { "Content-Type": MIME_TYPES[ext] ?? "application/octet-stream" });
  fs.createReadStream(target).pipe(res);
  return true;
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", `http://${req.headers.host ?? "127.0.0.1"}`);
  const pathname = url.pathname;

  try {
    if (req.method === "GET" && pathname === "/api/health") {
      return sendJson(res, 200, { ok: true, service: "moonrays-upi-api" });
    }

    if (req.method === "POST" && pathname === "/api/orders") {
      const body = await readJsonBody(req);
      const requestId = cleanOptionalString(body.requestId, 64);

      if (requestId) {
        const existing = findOrderByRequestId.get(requestId);
        if (existing) {
          const qrDataUrl = await generateQrDataUrl(existing.upi_uri);
          return sendJson(res, 200, {
            orderId: existing.order_id,
            itemSummary: existing.item_summary,
            durationSummary: existing.duration_summary,
            items: JSON.parse(existing.items_json),
            amountInr: existing.amount_inr,
            upiId: SERVER_CONFIG.upiId,
            upiUri: existing.upi_uri,
            qrDataUrl,
            status: existing.status,
            createdAt: existing.created_at,
          });
        }
      }

      // Security: always compute total amount strictly from backend catalog.json
      const validation = resolveAuthoritativeItems(body.items);
      if (validation.error) {
        return sendJson(res, 400, { error: validation.error });
      }

      const customerName = cleanOptionalString(body.customerName, 80);
      const customerPhone = cleanOptionalString(body.customerPhone, 40);
      const orderId = generateOrderId();
      const upiUri = buildUpiUri(validation.amountInr, orderId);
      const qrDataUrl = await generateQrDataUrl(upiUri);
      const createdAt = new Date().toISOString();

      insertOrder.run(
        orderId,
        requestId,
        customerName,
        customerPhone,
        JSON.stringify(validation.resolved),
        validation.itemSummary,
        validation.durationSummary,
        validation.amountInr,
        upiUri,
        createdAt,
      );

      return sendJson(res, 201, {
        orderId,
        itemSummary: validation.itemSummary,
        durationSummary: validation.durationSummary,
        items: validation.resolved,
        amountInr: validation.amountInr,
        upiId: SERVER_CONFIG.upiId,
        upiUri,
        qrDataUrl,
        status: "Pending Verification",
        createdAt,
      });
    }

    const submitMatch = pathname.match(/^\/api\/orders\/(MR[A-Z0-9]{8,20})\/verify-utr$/);
    if (req.method === "POST" && submitMatch) {
      const orderId = submitMatch[1];
      const order = findOrderById.get(orderId);
      if (!order) {
        return sendJson(res, 404, { error: "Order not found. Please start checkout again." });
      }

      const body = await readJsonBody(req);
      const rawUtr = typeof body.utrNumber === "string" ? body.utrNumber.trim() : "";
      if (!/^\d{12}$/.test(rawUtr)) {
        return sendJson(res, 400, {
          error: "UTR number must be exactly 12 numeric digits (no spaces or letters).",
        });
      }

      if (body.confirmedPayment !== true) {
        return sendJson(res, 400, {
          error: "Please confirm that you have successfully completed the payment.",
        });
      }

      if (order.utr_number && order.utr_number !== rawUtr) {
        return sendJson(res, 409, {
          error: "A different UTR number has already been submitted for this order.",
        });
      }

      const duplicateUtr = findOrderByUtr.get(rawUtr);
      if (duplicateUtr && duplicateUtr.order_id !== orderId) {
        return sendJson(res, 409, {
          error: "This 12-digit UTR number has already been submitted for another order.",
        });
      }

      const customerName = cleanOptionalString(body.customerName, 80);
      const customerPhone = cleanOptionalString(body.customerPhone, 40);
      const submittedAt = order.utr_submitted_at ?? new Date().toISOString();

      if (!order.utr_number) {
        updateOrderUtr.run(rawUtr, customerName, customerPhone, submittedAt, orderId);
      }

      const updated = findOrderById.get(orderId);
      const wa = buildWhatsappPayload(updated, rawUtr);

      return sendJson(res, 200, {
        orderId: updated.order_id,
        status: "Pending Verification",
        utrNumber: rawUtr,
        amountInr: updated.amount_inr,
        itemSummary: updated.item_summary,
        durationSummary: updated.duration_summary,
        upiId: SERVER_CONFIG.upiId,
        submittedAt,
        whatsappUrl: wa.whatsappUrl,
        whatsappMessage: wa.whatsappMessage,
      });
    }

    // Protected admin-only listing when MOONRAYS_ADMIN_TOKEN env var is explicitly configured
    if (req.method === "GET" && pathname === "/api/admin/orders") {
      if (!SERVER_CONFIG.adminToken) {
        return sendJson(res, 403, { error: "Admin endpoint disabled." });
      }
      const auth = req.headers.authorization ?? "";
      if (auth !== `Bearer ${SERVER_CONFIG.adminToken}`) {
        return sendJson(res, 401, { error: "Unauthorized." });
      }
      return sendJson(res, 200, { orders: listRecentOrders.all() });
    }

    if (pathname.startsWith("/api/")) {
      return sendJson(res, 404, { error: "API route not found." });
    }

    if (req.method === "GET" && serveStaticFile(pathname, res)) {
      return;
    }

    return sendJson(res, 404, { error: "Not found." });
  } catch (err) {
    console.error("[moonrays-api] error:", err);
    return sendJson(res, 500, { error: "Internal server error." });
  }
});

server.listen(SERVER_CONFIG.port, "0.0.0.0", () => {
  console.log(`[moonrays-api] listening on http://127.0.0.1:${SERVER_CONFIG.port}`);
});
