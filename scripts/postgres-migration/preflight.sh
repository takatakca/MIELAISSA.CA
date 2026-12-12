#!/usr/bin/env bash
# Pré-vérification EN LECTURE SEULE de la base PostgreSQL cible (Coolify) de Miel Aissa.
# - Refuse toute URL qui n'est pas postgres:// ou postgresql:// (MongoDB et MySQL interdits).
# - Se connecte, lit la version, la base courante, l'encodage et l'existence de tables.
# - Ouvre une transaction READ ONLY : n'écrit rien, ne crée rien, n'importe rien.
# - N'affiche jamais l'URL ni le mot de passe.
# Usage : DATABASE_URL=postgres://... bash scripts/postgres-migration/preflight.sh
# Signé : Taktak — 2026-12-10
set -euo pipefail

url="${DATABASE_URL:-}"
if [[ -z "$url" ]]; then
  echo "REFUS : DATABASE_URL absente (à définir comme secret d'exécution Coolify, jamais dans Git)." >&2
  exit 2
fi
case "$url" in
  postgres://*|postgresql://*) ;;
  *)
    echo "REFUS : seule une base PostgreSQL est autorisée (règle propriétaire : MongoDB interdit, PostgreSQL sur Coolify seulement)." >&2
    exit 3
    ;;
esac
command -v psql >/dev/null || { echo "REFUS : client psql absent." >&2; exit 4; }

out="$(PGCONNECT_TIMEOUT=10 psql "$url" -X -A -t -v ON_ERROR_STOP=1 -q 2>&1 <<'SQL'
BEGIN TRANSACTION READ ONLY;
SELECT 'server_version_num=' || current_setting('server_version_num');
SELECT 'database=' || current_database();
SELECT 'encoding=' || pg_encoding_to_char(encoding) FROM pg_database WHERE datname = current_database();
SELECT 'read_only_tx=' || current_setting('transaction_read_only');
SELECT 'user_tables=' || count(*) FROM information_schema.tables
  WHERE table_schema NOT IN ('pg_catalog','information_schema') AND table_type = 'BASE TABLE';
ROLLBACK;
SQL
)" || { echo "ÉCHEC : connexion ou requête refusée (détail masqué pour ne pas exposer l'URL)." >&2; exit 5; }

echo "$out"
ver="$(sed -n 's/^server_version_num=//p' <<<"$out")"
if [[ -n "$ver" && "$ver" -lt 150000 ]]; then
  echo "AVERTISSEMENT : PostgreSQL < 15 ; viser 16 ou plus sur Coolify." >&2
fi
grep -q '^encoding=UTF8$' <<<"$out" || echo "AVERTISSEMENT : encodage non UTF8." >&2
echo "PASS : base PostgreSQL joignable, transaction en lecture seule, rien n'a été écrit."
