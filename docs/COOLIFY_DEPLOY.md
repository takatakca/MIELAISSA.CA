# MIELAISSA — Fiche de déploiement Coolify — PRÉPARATION

Signé : Taktak — 2026-12-10. **Aucune application Coolify créée ou vérifiée par un agent ; aucun accès à coolify.takatak.ca depuis l'exécuteur de cette session ; DNS inchangé.**

## Application (à créer par le propriétaire ou un agent ayant l'accès)

| Réglage | Valeur |
| --- | --- |
| Source | GitHub `takatakca/MIELAISSA.CA`, branche `main` (après fusion des PR en attente) |
| Build pack | Dockerfile (racine du dépôt) — Node 22, serveur Next.js standalone |
| Port exposé | 3000 |
| Contrôle de santé | `GET /api/health` → 200, JSON `ok: true` (déjà dans le Dockerfile) |
| Domaine de prévisualisation | sous-domaine technique non public ; **ne pas** pointer `mielaissa.ca` |
| Base | ressource PostgreSQL 16+ dédiée (voir docs/POSTGRESQL_MIGRATION.md) |

## Construction

Fournir le SHA Git complet de la source compilée dans l’argument Docker `SOURCE_COMMIT`. Vérifier le résultat sur la seule cible autorisée.

## Variables d'exécution

| Nom | Valeur | Note |
| --- | --- | --- |
| `SITE_RELEASE_PUBLIC` | `false` | Le build public reste bloqué tant que le prototype rejeté n'est pas remplacé (next.config.mjs) |
| `RELEASE_SHA` | SHA complet facultatif | Repli de diagnostic si le paquet ne contient pas de révision |
| `NEXT_TELEMETRY_DISABLED` | `1` | |
| `DATABASE_URL` | secret Coolify, `postgresql://...` | Pas encore lu par l'application ; vérifier avec `preflight.sh` |

## Vérification LIVE après création (agent)

1. `GET https://<sous-domaine>/api/health` → 200 avec `revisionSource=build` et `revision` identique au SHA attendu.
2. `POST /api/checkout` → 503 `CHECKOUT_NOT_CONFIGURED` (le paiement doit rester fermé).
3. Balise `robots` de la page et `robots.txt` : noindex tant que la prévisualisation n'est pas acceptée.
4. Consigner les preuves (SHA, codes HTTP, heure) dans docs/AGENT_HANDOFF.md et dans le Drive.

## Interdit sans le oui de Matt

Changer le DNS de `mielaissa.ca`, retirer l'avis de déménagement, activer le paiement, envoyer un courriel client, tout achat (domaine, plan, serveur).
