import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { getStore } from "@netlify/blobs";
import QRCode from "qrcode";

const UPI_ID = process.env.MOONRAYS_UPI_ID ?? "prabhatparihar777@okaxis";
const PAYEE_NAME = process.env.MOONRAYS_PAYEE_NAME ?? "MoonRays";
const WHATSAPP_NUMBER = process.env.MOONRAYS_WHATSAPP_NUMBER ?? "+919251075596";
const ORDER_SECRET =
  process.env.MOONRAYS_ORDER_SECRET ??
  crypto.createHash("sha256").update(`${UPI_ID}:${WHATSAPP_NUMBER}:moonrays-v1`).digest("hex");

function loadCatalog() {
  const candidates = [
    path.resolve(process.cwd(), "src/data/catalog.json"),
    path.resolve("/var/task/src/data/catalog.json"),
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) {
      return JSON.parse(fs.readFileSync(p, "utf8"));
    }
  }
  throw new Error("Catalog not found");
}

const catalogRaw = loadCatalog();
const PLAN_LOOKUP = new Map();
for (const platform of catalogRaw.platforms) {
  for (const plan of platform.plans) {
    PLAN_LOOKUP.set(`${platform.id}:${plan.id}`, { platform, plan });
  }
}

function getBlobStore() {
  try {
    return getStore("moonrays-orders");
  } catch {
    return null;
  }
}

function signOrderPayload(payload) {
  const body = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto.createHmac("sha256", ORDER_SECRET).update(body).digest("base64url");
  return `${body}.${sig}`;
}

function verifyOrderToken(token) {
  if (typeof token !== "string" || !token.includes(".")) return null;
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  const expected = crypto.createHmac("sha256", ORDER_SECRET).update(body).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    return JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
  } catch {
    return null;
  }
}

function json(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

function cleanOptionalString(val, maxLen = 80) {
  if (typeof val !== "string") return null;
  const trimmed = val.trim().replace(/\s+/g, " ");
  return trimmed ? trimmed.slice(0, maxLen) : null;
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
  return `upi://pay?pa=${UPI_ID}&pn=${encodeURIComponent(PAYEE_NAME)}&am=${amountInr}&cu=INR&tn=${encodeURIComponent(orderId)}`;
}

async function generateQrDataUrl(upiUri) {
  return QRCode.toDataURL(upiUri, {
    width: 520,
    margin: 2,
    errorCorrectionLevel: "M",
    color: { dark: "#111111", light: "#ffffff" },
  });
}

function buildWhatsappPayload(order, utrNumber) {
  const digits = WHATSAPP_NUMBER.replace(/\D/g, "");
  const message = [
    "Hello MoonRays! I have completed my payment and would like to verify my order.",
    "",
    "Order Details:",
    "",
    `* Order ID: ${order.orderId}`,
    `* Product/Combo: ${order.itemSummary}`,
    `* Subscription Duration: ${order.durationSummary}`,
    `* Amount Paid: ₹${order.amountInr}`,
    `* UTR Number: ${utrNumber}`,
    `* UPI ID: ${UPI_ID}`,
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

    const variantTag =
      found.plan.variantGroup === "shared"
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

export default async function handler(req) {
  const url = new URL(req.url);
  const normalizedPath =
    url.pathname.replace(/^\/\.netlify\/functions\/api/, "").replace(/^\/api/, "") || "/";

  try {
    if (req.method === "GET" && normalizedPath === "/health") {
      return json(200, { ok: true, service: "moonrays-netlify-api" });
    }

    const store = getBlobStore();

    if (req.method === "POST" && normalizedPath === "/orders") {
      const body = await req.json().catch(() => ({}));
      const requestId = cleanOptionalString(body.requestId, 64);

      if (store && requestId) {
        const existingId = await store.get(`req:${requestId}`);
        if (existingId) {
          const existing = await store.get(`order:${existingId}`, { type: "json" });
          if (existing) {
            const qrDataUrl = await generateQrDataUrl(existing.upiUri);
            return json(200, { ...existing, qrDataUrl });
          }
        }
      }

      const validation = resolveAuthoritativeItems(body.items);
      if (validation.error) {
        return json(400, { error: validation.error });
      }

      const orderId = generateOrderId();
      const upiUri = buildUpiUri(validation.amountInr, orderId);
      const qrDataUrl = await generateQrDataUrl(upiUri);
      const createdAt = new Date().toISOString();

      const orderRecord = {
        orderId,
        requestId,
        customerName: cleanOptionalString(body.customerName, 80),
        customerPhone: cleanOptionalString(body.customerPhone, 40),
        items: validation.resolved,
        itemSummary: validation.itemSummary,
        durationSummary: validation.durationSummary,
        amountInr: validation.amountInr,
        upiId: UPI_ID,
        upiUri,
        utrNumber: null,
        status: "Pending Verification",
        createdAt,
        utrSubmittedAt: null,
      };

      const orderToken = signOrderPayload({
        orderId,
        itemSummary: validation.itemSummary,
        durationSummary: validation.durationSummary,
        amountInr: validation.amountInr,
        upiUri,
        createdAt,
      });

      if (store) {
        await store.setJSON(`order:${orderId}`, orderRecord);
        if (requestId) {
          await store.set(`req:${requestId}`, orderId);
        }
      }

      return json(201, {
        ...orderRecord,
        orderToken,
        qrDataUrl,
      });
    }

    const match = normalizedPath.match(/^\/orders\/(MR[A-Z0-9]{8,20})\/verify-utr$/);
    if (req.method === "POST" && match) {
      const orderId = match[1];
      const body = await req.json().catch(() => ({}));

      const rawUtr = typeof body.utrNumber === "string" ? body.utrNumber.trim() : "";
      if (!/^\d{12}$/.test(rawUtr)) {
        return json(400, {
          error: "UTR number must be exactly 12 numeric digits (no spaces or letters).",
        });
      }
      if (body.confirmedPayment !== true) {
        return json(400, {
          error: "Please confirm that you have successfully completed the payment.",
        });
      }

      let order = store ? await store.get(`order:${orderId}`, { type: "json" }) : null;
      if (!order) {
        const verified = verifyOrderToken(body.orderToken);
        if (!verified || verified.orderId !== orderId) {
          return json(404, { error: "Order not found. Please start checkout again." });
        }
        order = {
          ...verified,
          utrNumber: null,
          status: "Pending Verification",
          utrSubmittedAt: null,
        };
      }

      if (order.utrNumber && order.utrNumber !== rawUtr) {
        return json(409, {
          error: "A different UTR number has already been submitted for this order.",
        });
      }

      if (store) {
        const existingUtrOrderId = await store.get(`utr:${rawUtr}`);
        if (existingUtrOrderId && existingUtrOrderId !== orderId) {
          return json(409, {
            error: "This 12-digit UTR number has already been submitted for another order.",
          });
        }
      }

      const submittedAt = order.utrSubmittedAt ?? new Date().toISOString();
      if (!order.utrNumber) {
        order.utrNumber = rawUtr;
        order.status = "Pending Verification";
        order.utrSubmittedAt = submittedAt;
        if (store) {
          await store.setJSON(`order:${orderId}`, order);
          await store.set(`utr:${rawUtr}`, orderId);
        }
      }

      const wa = buildWhatsappPayload(order, rawUtr);

      return json(200, {
        orderId: order.orderId,
        status: "Pending Verification",
        utrNumber: rawUtr,
        amountInr: order.amountInr,
        itemSummary: order.itemSummary,
        durationSummary: order.durationSummary,
        upiId: UPI_ID,
        submittedAt,
        whatsappUrl: wa.whatsappUrl,
        whatsappMessage: wa.whatsappMessage,
      });
    }

    return json(404, { error: "API route not found." });
  } catch (err) {
    console.error("[moonrays-netlify-api] error:", err);
    return json(500, { error: "Internal server error." });
  }
}
