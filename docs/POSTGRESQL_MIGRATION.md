## 2026-12-14 — garde de préflight proposé (PR #11, non fusionnée)

Le script candidat exige PostgreSQL 16+, UTF8, read_only_tx=on et cinq lignes de preuve complètes et uniques; il ne publie ni sortie brute ni nom de base. Les 13 cas psql simulés valident les refus et la redaction. Ce contrôle ne prouve pas l'identité du serveur Coolify, la sauvegarde ou la migration réelle. L'ancien comportement décrit ci-dessous est celui de main tant que la PR reste ouverte.

# MIELAISSA — Migration des données vers PostgreSQL sur Coolify — PRÉPARATION

Signé : Taktak — 2026-12-10. **Préparation seulement : aucune base créée, aucune migration appliquée, aucun accès source ou cible confirmé.**

Règles propriétaire : PostgreSQL sur Coolify seulement (MongoDB interdit) ; aucun WordPress dans la cible ; LIVE seulement ; aucun achat ; aucun envoi externe sans le oui de Matt, item par item.

## 1. Constat vérifié qui change la source

- Contrôles publics du 2026-12-06 (GitHub Actions ocarinaspa #47667226872, 6/6 PASS) et du 2026-12-10 03:12 UTC (santé publique MIELAISSA #48462515861, PASS) : `mielaissa.ca` et `www` répondent 200 avec **l'avis de déménagement statique** (même contenu que `deploy/legacy-notice/index.html`).
- Conséquence : l'ancienne boutique WordPress/WooCommerce **n'est plus servie publiquement**. `npm run capture` contre le site public ne récupérerait que l'avis, pas les originaux. Les originaux (thème, médias, contenu) et les données (produits, clients, commandes, fidélité) doivent venir **d'une sauvegarde de l'hébergement d'origine** (MochaHost : l'entrée mielaissa.ca est active jusqu'au 01/08/2027 selon la liste maître du 2026-10-27, revérifiée le 2026-11-03).

## 2. Ce qu'il faut obtenir (geste propriétaire)

1. **Sauvegarde complète cPanel** de mielaissa.ca (fichiers `wp-content/` + base MySQL) ou, au minimum, un `mysqldump` de la base WordPress et une archive de `wp-content/uploads` et du thème actif.
2. Déposée **en privé** dans le Drive : MAIN → Miel Aissa → 6. Site web, hébergement et serveur. Jamais dans GitHub (données personnelles).
3. Indiquer si la sauvegarde est récente ou si la base a été modifiée depuis la mise en place de l'avis (diagnostic du 2026-11-05 : panne de base de données).

## 3. Première étape dès réception (sans le oui de Matt : lecture locale seulement)

```bash
node scripts/postgres-migration/inventory-wp-dump.mjs /chemin/prive/sauvegarde.sql
```

L'outil lit la sauvegarde hors ligne et n'affiche **que des comptes** : tables et lignes, préfixe WordPress, produits, variations, commandes (anciennes et HPOS), coupons, pièces jointes, utilisateurs, nombre de comptes avec `_miel_diamonds`. Aucune adresse, aucun nom, aucune valeur. Le résultat (comptes seulement) peut être consigné dans la relève.

## 4. Base cible sur Coolify (geste propriétaire, puis vérification agent)

1. Créer dans Coolify une ressource **PostgreSQL 16+** dédiée à MIELAISSA (pas de base partagée avec un autre marchand), avec sauvegardes planifiées activées.
2. Définir `DATABASE_URL` comme **secret d'exécution** de l'application Coolify MIELAISSA (jamais dans Git).
3. Vérification sans écriture :

```bash
DATABASE_URL=postgresql://... bash scripts/postgres-migration/preflight.sh
```

Le script refuse toute URL non PostgreSQL, ouvre une transaction `READ ONLY`, affiche version, base, encodage et nombre de tables, puis annule. Testé le 2026-12-10 contre un PostgreSQL 16 jetable : PASS ; refus vérifiés pour URL vide, `mongodb://`, `mongodb+srv://` et `mysql://`.

## 5. Schéma et import — après l'inventaire réel seulement

- Le schéma PostgreSQL sera **dérivé de l'inventaire réel** (types de produits, attributs, variations, taxes, livraison, fidélité). Aucun schéma ni aucune donnée ne sont inventés avant.
- Ordre prévu : catalogue (produits, variations, prix, stock, médias) → clients (avec base légale Loi 25 et règle de conservation) → historique de commandes en lecture seule → soldes de fidélité `_miel_diamonds` → coupons encore valides.
- Chaque étape : migration versionnée dans le dépôt, testée sur un PostgreSQL jetable en CI, comptes source = comptes cible, restauration testée, **puis** application sur Coolify avec l'accord de Matt.
- Les mots de passe WordPress ne sont pas migrés tels quels : réinitialisation à la première connexion, ou identité TAKATAK-V1 quand le scope MIELAISSA existera.

## 6. Ce qui reste interdit tant que ces étapes ne sont pas prouvées

Paiement (reste 503), DNS, retrait de l'avis, envoi de courriels aux clients, déclaration « migré » ou « LIVE ».
