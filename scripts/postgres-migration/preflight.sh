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

# Ne jamais publier une sortie brute du client (erreur, notice ou données inattendues).
# Les cinq preuves doivent être présentes, uniques et dans l'ordre attendu.
mapfile -t evidence <<< "$out"
if [[ ${#evidence[@]} -ne 5 || ! ${evidence[0]} =~ ^server_version_num=([0-9]{6})$ ]]; then
  echo "REFUS : preuve PostgreSQL incomplète ou ambiguë." >&2
  exit 6
fi
ver="${BASH_REMATCH[1]}"
if [[ ! ${evidence[1]} =~ ^database=.+$ || ${evidence[2]} != encoding=UTF8 || ${evidence[3]} != read_only_tx=on || ! ${evidence[4]} =~ ^user_tables=[0-9]+$ ]]; then
  echo "REFUS : preuves base, UTF8, lecture seule ou inventaire invalides." >&2
  exit 6
fi
if (( 10#$ver < 160000 )); then
  echo "REFUS : PostgreSQL 16 ou plus requis." >&2
  exit 7
fi
printf '%s\n' "server_version_num=$ver" "encoding=UTF8" "read_only_tx=on" "${evidence[4]}"
echo "PASS : base PostgreSQL joignable, transaction en lecture seule, rien n'a été écrit."
