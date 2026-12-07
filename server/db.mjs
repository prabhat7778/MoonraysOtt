import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(__dirname, "../data");
fs.mkdirSync(dataDir, { recursive: true });

const dbPath = path.join(dataDir, "moonrays.db");
export const db = new DatabaseSync(dbPath);

db.exec(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS orders (
    order_id TEXT PRIMARY KEY,
    request_id TEXT UNIQUE,
    customer_name TEXT,
    customer_phone TEXT,
    items_json TEXT NOT NULL,
    item_summary TEXT NOT NULL,
    duration_summary TEXT NOT NULL,
    amount_inr INTEGER NOT NULL,
    upi_uri TEXT NOT NULL,
    utr_number TEXT UNIQUE,
    payment_confirmed INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'Pending Verification',
    created_at TEXT NOT NULL,
    utr_submitted_at TEXT
  );
`);

export const findOrderByRequestId = db.prepare(
  `SELECT * FROM orders WHERE request_id = ? LIMIT 1`,
);

export const findOrderById = db.prepare(
  `SELECT * FROM orders WHERE order_id = ? LIMIT 1`,
);

export const findOrderByUtr = db.prepare(
  `SELECT order_id, status FROM orders WHERE utr_number = ? LIMIT 1`,
);

export const insertOrder = db.prepare(`
  INSERT INTO orders (
    order_id,
    request_id,
    customer_name,
    customer_phone,
    items_json,
    item_summary,
    duration_summary,
    amount_inr,
    upi_uri,
    status,
    created_at
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending Verification', ?)
`);

export const updateOrderUtr = db.prepare(`
  UPDATE orders
  SET
    utr_number = ?,
    payment_confirmed = 1,
    customer_name = COALESCE(?, customer_name),
    customer_phone = COALESCE(?, customer_phone),
    status = 'Pending Verification',
    utr_submitted_at = ?
  WHERE order_id = ?
`);

export const listRecentOrders = db.prepare(`
  SELECT
    order_id,
    customer_name,
    customer_phone,
    item_summary,
    duration_summary,
    amount_inr,
    utr_number,
    status,
    created_at,
    utr_submitted_at
  FROM orders
  ORDER BY created_at DESC
  LIMIT 100
`);
