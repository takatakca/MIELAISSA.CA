#!/usr/bin/env node
// Inventaire HORS LIGNE d'une sauvegarde SQL (mysqldump) de l'ancien WordPress/WooCommerce
// de Miel Aissa, en vue de la migration vers PostgreSQL sur Coolify.
//
// Ne se connecte à rien, n'écrit rien à côté de la sauvegarde, n'importe rien.
// N'affiche AUCUNE valeur de donnée : seulement des noms de tables, des noms de clés
// méta et des comptes. Les courriels, noms, adresses et commandes ne sortent jamais.
//
// Usage : node scripts/postgres-migration/inventory-wp-dump.mjs /chemin/prive/sauvegarde.sql [--json]
// Signé : Taktak — 2026-12-10

import { createReadStream } from "node:fs";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";

// Clés méta dont on veut connaître le nombre d'occurrences (noms seulement, jamais les valeurs).
export const WATCHED_META_KEYS = [
  "_miel_diamonds", // fidélité historique — à préserver
  "_sku",
  "_price",
  "_regular_price",
  "_sale_price",
  "_stock",
  "_stock_status",
  "_manage_stock",
  "_product_attributes",
  "_thumbnail_id",
  "_product_image_gallery",
  "_order_total",
  "_billing_email",
  "_customer_user",
  "_wp_attached_file",
];

// Découpe les tuples d'une instruction INSERT ... VALUES (...),(...);
// Retourne un tableau de tuples, chaque tuple étant un tableau de champs bruts (chaînes).
export function parseValues(sql) {
  const tuples = [];
  let i = sql.search(/\bVALUES\b/i);
  if (i < 0) return tuples;
  i += 6;
  let depth = 0;
  let inStr = false;
  let field = "";
  let tuple = null;
  for (; i < sql.length; i++) {
    const c = sql[i];
    if (inStr) {
      if (c === "\\") {
        field += c + (sql[i + 1] ?? "");
        i++;
      } else if (c === "'") {
        if (sql[i + 1] === "'") {
          field += "''";
          i++;
        } else {
          inStr = false;
          field += c;
        }
      } else field += c;
      continue;
    }
    if (c === "'") {
      inStr = true;
      field += c;
    } else if (c === "(") {
      if (depth === 0) {
        tuple = [];
        field = "";
      } else field += c;
      depth++;
    } else if (c === ")") {
      depth--;
      if (depth === 0) {
        tuple.push(field.trim());
        tuples.push(tuple);
        tuple = null;
      } else field += c;
    } else if (c === "," && depth === 1) {
      tuple.push(field.trim());
      field = "";
    } else if (depth >= 1) field += c;
  }
  return tuples;
}

const unquote = (v) =>
  v.startsWith("'") && v.endsWith("'")
    ? v.slice(1, -1).replace(/''/g, "'").replace(/\\(.)/g, "$1")
    : v;

export function createInventory() {
  return {
    tables: {}, // nom -> { columns: [...], rows: n }
    prefix: null,
    postsByType: {},
    postsByTypeStatus: {},
    metaKeys: {}, // table -> { key: n } pour les clés surveillées
    otherMetaKeyCount: {}, // table -> nombre de clés distinctes non surveillées
    _otherKeys: {},
  };
}

function columnsOf(createSql) {
  const cols = [];
  for (const line of createSql.split("\n")) {
    const m = line.match(/^\s*`([^`]+)`\s+\w/);
    if (m) cols.push(m[1]);
  }
  return cols;
}

export function ingestStatement(inv, stmt) {
  const create = stmt.match(/^\s*CREATE TABLE\s+(?:IF NOT EXISTS\s+)?`([^`]+)`/i);
  if (create) {
    const name = create[1];
    inv.tables[name] = { columns: columnsOf(stmt), rows: inv.tables[name]?.rows ?? 0 };
    const p = name.match(/^(.*)options$/);
    if (p && !inv.prefix) inv.prefix = p[1];
    return;
  }
  const ins = stmt.match(/^\s*INSERT\s+(?:IGNORE\s+)?INTO\s+`([^`]+)`/i);
  if (!ins) return;
  const name = ins[1];
  const t = (inv.tables[name] ??= { columns: [], rows: 0 });
  const tuples = parseValues(stmt);
  t.rows += tuples.length;
  if (/posts$/.test(name) && !/meta/.test(name)) {
    const ti = t.columns.indexOf("post_type");
    const si = t.columns.indexOf("post_status");
    if (ti >= 0)
      for (const row of tuples) {
        const type = unquote(row[ti] ?? "");
        const status = si >= 0 ? unquote(row[si] ?? "") : "?";
        inv.postsByType[type] = (inv.postsByType[type] ?? 0) + 1;
        const k = `${type} / ${status}`;
        inv.postsByTypeStatus[k] = (inv.postsByTypeStatus[k] ?? 0) + 1;
      }
  }
  if (/meta$/.test(name)) {
    const ki = t.columns.indexOf("meta_key");
    if (ki >= 0) {
      const watched = (inv.metaKeys[name] ??= {});
      const other = (inv._otherKeys[name] ??= new Set());
      for (const row of tuples) {
        const key = unquote(row[ki] ?? "");
        if (WATCHED_META_KEYS.includes(key)) watched[key] = (watched[key] ?? 0) + 1;
        else other.add(key);
      }
      inv.otherMetaKeyCount[name] = other.size;
    }
  }
}

// Lit une sauvegarde mysqldump ligne par ligne ; une instruction se termine par « ; » en fin de ligne.
export async function inventoryFile(path) {
  const inv = createInventory();
  const rl = createInterface({ input: createReadStream(path), crlfDelay: Infinity });
  let buf = "";
  for await (const line of rl) {
    if (!buf && (line.startsWith("--") || line.startsWith("/*") || line.trim() === "")) continue;
    buf += (buf ? "\n" : "") + line;
    if (/;\s*$/.test(line)) {
      ingestStatement(inv, buf);
      buf = "";
    }
  }
  if (buf) ingestStatement(inv, buf);
  return finalize(inv);
}

export function finalize(inv) {
  const { _otherKeys, ...out } = inv;
  const p = inv.prefix ?? "wp_";
  const has = (n) => n in inv.tables;
  out.summary = {
    prefix: inv.prefix,
    tableCount: Object.keys(inv.tables).length,
    woocommerceTables: Object.keys(inv.tables).filter((n) => /woocommerce|wc_/.test(n)).length,
    hposOrders: has(`${p}wc_orders`) ? inv.tables[`${p}wc_orders`].rows : null,
    legacyOrders: inv.postsByType.shop_order ?? 0,
    products: inv.postsByType.product ?? 0,
    variations: inv.postsByType.product_variation ?? 0,
    coupons: inv.postsByType.shop_coupon ?? 0,
    attachments: inv.postsByType.attachment ?? 0,
    users: has(`${p}users`) ? inv.tables[`${p}users`].rows : null,
    loyaltyDiamondsMeta: inv.metaKeys[`${p}usermeta`]?._miel_diamonds ?? 0,
  };
  for (const t of Object.values(out.tables)) t.columns = t.columns.length;
  return out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const path = process.argv[2];
  if (!path) {
    console.error("Usage : inventory-wp-dump.mjs /chemin/prive/sauvegarde.sql [--json]");
    process.exit(2);
  }
  const inv = await inventoryFile(path);
  if (process.argv.includes("--json")) console.log(JSON.stringify(inv, null, 2));
  else {
    console.log("Inventaire (comptes seulement, aucune valeur de donnée) :");
    for (const [k, v] of Object.entries(inv.summary)) console.log(`  ${k}: ${v ?? "absent"}`);
    console.log("Tables :");
    for (const [n, t] of Object.entries(inv.tables).sort())
      console.log(`  ${n}: ${t.rows} lignes, ${t.columns} colonnes`);
  }
}
