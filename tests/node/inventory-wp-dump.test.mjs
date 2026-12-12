// Données de test SYNTHÉTIQUES (aucune donnée réelle de Miel Aissa).
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  parseValues,
  inventoryFile,
} from "../../scripts/postgres-migration/inventory-wp-dump.mjs";

test("parseValues respecte guillemets, échappements et parenthèses dans les chaînes", () => {
  const t = parseValues(
    "INSERT INTO `x` VALUES (1,'a, (b)','c\\'d'),(2,'it''s',NULL);",
  );
  assert.equal(t.length, 2);
  assert.deepEqual(t[0], ["1", "'a, (b)'", "'c\\'d'"]);
  assert.deepEqual(t[1], ["2", "'it''s'", "NULL"]);
});

const dump = `-- MySQL dump synthétique
CREATE TABLE \`zz_options\` (
  \`option_id\` bigint NOT NULL,
  \`option_name\` varchar(191) NOT NULL
);
CREATE TABLE \`zz_posts\` (
  \`ID\` bigint NOT NULL,
  \`post_title\` text NOT NULL,
  \`post_status\` varchar(20) NOT NULL,
  \`post_type\` varchar(20) NOT NULL
);
INSERT INTO \`zz_posts\` VALUES (1,'Produit A','publish','product'),(2,'Var, 1','publish','product_variation'),
(3,'Commande','wc-completed','shop_order'),(4,'Brouillon','draft','product');
CREATE TABLE \`zz_users\` (
  \`ID\` bigint NOT NULL,
  \`user_email\` varchar(100) NOT NULL
);
INSERT INTO \`zz_users\` VALUES (1,'personne@example.invalid'),(2,'autre@example.invalid');
CREATE TABLE \`zz_usermeta\` (
  \`umeta_id\` bigint NOT NULL,
  \`user_id\` bigint NOT NULL,
  \`meta_key\` varchar(255) DEFAULT NULL,
  \`meta_value\` longtext
);
INSERT INTO \`zz_usermeta\` VALUES (1,1,'_miel_diamonds','40'),(2,2,'_miel_diamonds','7'),(3,1,'first_name','Secret');
`;

test("inventaire : comptes seulement, préfixe détecté, aucune valeur personnelle", async () => {
  const dir = mkdtempSync(join(tmpdir(), "inv-"));
  const file = join(dir, "dump.sql");
  writeFileSync(file, dump);
  const inv = await inventoryFile(file);
  assert.equal(inv.summary.prefix, "zz_");
  assert.equal(inv.summary.products, 2);
  assert.equal(inv.summary.variations, 1);
  assert.equal(inv.summary.legacyOrders, 1);
  assert.equal(inv.summary.users, 2);
  assert.equal(inv.summary.loyaltyDiamondsMeta, 2);
  assert.equal(inv.postsByTypeStatus["product / draft"], 1);
  const out = JSON.stringify(inv);
  for (const secret of ["personne@example.invalid", "Secret", "Produit A", "\"40\""])
    assert.equal(out.includes(secret), false, `fuite : ${secret}`);
});
