// Règles de pile du propriétaire (Taktak, 2026-12) : PostgreSQL sur Coolify seulement,
// aucune base MongoDB, aucun WordPress à l'exécution ni dans la publication.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const root = new URL("../../", import.meta.url).pathname;
const read = (p) => readFileSync(join(root, p), "utf8");

const forbiddenPackages = [
  /^mongodb$/,
  /^mongoose$/,
  /^@?mongo/,
  /^@typegoose\//,
  /^@wordpress\//,
  /^wpapi$/,
  /^@woocommerce\//,
  /^woocommerce/,
];

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(ts|tsx|mjs|js)$/.test(name)) out.push(p);
  }
  return out;
}

test("aucune dépendance MongoDB ou WordPress dans package.json et le lockfile", () => {
  const pkg = JSON.parse(read("package.json"));
  const names = Object.keys({ ...pkg.dependencies, ...pkg.devDependencies });
  const lock = JSON.parse(read("package-lock.json"));
  for (const key of Object.keys(lock.packages || {})) {
    const n = key.replace(/^.*node_modules\//, "");
    if (n) names.push(n);
  }
  for (const name of names)
    for (const rule of forbiddenPackages)
      assert.equal(rule.test(name), false, `dépendance interdite : ${name}`);
});

test("le code applicatif n'appelle ni MongoDB ni une API WordPress", () => {
  for (const file of walk(join(root, "src"))) {
    const src = readFileSync(file, "utf8");
    assert.doesNotMatch(src, /mongodb(\+srv)?:\/\/|from ["']mongo/i, file);
    assert.doesNotMatch(src, /wp-json|wp-admin|xmlrpc\.php|woocommerce\/v\d/i, file);
  }
});

test("toute URL de base de données déclarée est PostgreSQL", () => {
  const env = read(".env.example");
  for (const line of env.split("\n")) {
    const m = line.match(/^\s*([A-Z0-9_]*DATABASE[A-Z0-9_]*)\s*=\s*(\S+)/);
    if (m && m[2] !== "")
      assert.match(m[2], /^postgres(ql)?:\/\//, `${m[1]} doit être PostgreSQL`);
  }
});

test("aucun flux GitHub ne publie vers WordPress", () => {
  const dir = join(root, ".github/workflows");
  for (const name of readdirSync(dir)) {
    const yml = readFileSync(join(dir, name), "utf8");
    assert.doesNotMatch(yml, /MIELAISSA_WP_ROOT|wp-content\/plugins.*rsync|rsync[^\n]*wp-content/, name);
  }
  assert.equal(existsSync(join(dir, "deploy.yml")), false, "deploy.yml WordPress retiré");
});

test("la santé déclare WordPress non requis à l'exécution", () => {
  assert.match(read("src/app/api/health/route.ts"), /wordpressRequiredAtRuntime:\s*false/);
});

test("la pré-vérification refuse toute base qui n'est pas PostgreSQL", async () => {
  const { spawnSync } = await import("node:child_process");
  const script = join(root, "scripts/postgres-migration/preflight.sh");
  for (const [url, code] of [["", 2], ["mongodb://h/db", 3], ["mongodb+srv://h/db", 3], ["mysql://h/db", 3]]) {
    const r = spawnSync("bash", [script], { env: { PATH: process.env.PATH, DATABASE_URL: url } });
    assert.equal(r.status, code, `${url || "(vide)"} → ${r.status}`);
  }
});
