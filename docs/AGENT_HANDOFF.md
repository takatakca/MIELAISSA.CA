## 29 décembre 2026 — Vérification de la version publique

Issue #15, base `6f87d92f`. Les 13 tests du vérificateur de version passent localement avec des réponses fictives. Le contrôle public échoue sur HTTP 500 à la route de santé. Aucun changement du site, des données ou de l’hébergement. Voir `docs/COOLIFY_DEPLOY.md` pour la commande de vérification.

Signé Codex 812db71c.

## 26 décembre 2026 — Révision de la boutique Node

Base après #12, `34e88088840864a2d0b0f27823e9b72c7041f8a8`. Le domaine affiche un avis de transfert. La branche `codex/verify-node-revision-20261226` vérifie l’identité du paquet Node compilé et de l’image isolée. Aucun changement du site public ni des données. Le blocage de la maquette reste en vigueur.

Signé par Codex, relais c8671fb1.

## Relève indépendante — 2026-12-14

2026-12-14 — Succession FESTI-ICE → MIELAISSA (Chat GPT-6.2). FESTI-ICE checkpoint récent 13:29:55Z et PR #5 réservée, Cake Concierge et Taxi Chambly également actifs récemment; MIELAISSA choisi sur absence de claim récent observable, sans certitude globale. Main 9e5319ec59606fe52d0eca6b5ee07e18a7ed0404 : CI Node 49013633931, PHP/JS 49013633890 et public-health 49013633877 SUCCESS; dernier schedule visible 49207886147 SUCCESS, uniquement notice HTML. Web lecteur racine copie crawled last week: avis déménagement, www et /api/health inaccessibles. Aucun SHA HTTP frais. Recherche Drive ciblée backup/SQL/export: aucun artefact authentique trouvé. Correctif préflight sur branche séparée PR #11 : code 3c849920ec37078c6a98187194f90fa97a6dfebd, blob 3b4537d1c49c0ec654b7ab0fec4409c22e077c70 identique au script local testé (13/13 cas psql simulé, bash -n OK); tests ajoutés 4fa1eac12b90c6bc919badbfd55f64cf0da0f657. Exige PG16+, UTF8, cinq preuves uniques ordonnées, read_only_tx=on, compteur valide, masque sortie brute et nom de base. CI PR 49299373369 et 49299373382 en cours au contrôle, pas PASS affirmé. Aucune DB réelle connectée, aucun déploiement, merge, achat, reset, logout, courriel ou envoi externe. Prochain pas: CI exacte/revue, sauvegarde source cPanel restaurable et export réel, cible Coolify PG16+ autorisée, fidélité et flux TAKATAK/paiement/SEO/QA LIVE. SITE_RELEASE_PUBLIC reste fermé. Non certifié LIVE.

---

## Contrôle d'accès — 2026-12-13 11:14 HNE — session ChatGPT (lecture seule)

### Dépôt demandé : accès non rétabli
- Compte GitHub actuellement authentifié : `takatakca` (ID numérique 206367746).
- `get_repo(mwb-resto/miel-aissa)` : HTTP 404 Not Found.
- `fetch_pr(mwb-resto/miel-aissa, #1)` : HTTP 404 Not Found.
- `fetch_commit(mwb-resto/miel-aissa, 2a7a98a)` : HTTP 404 / SHA introuvable.
- Liste des dépôts accessibles filtrée sur le propriétaire `mwb-resto` : zéro dépôt. Recherche GitHub des dépôts `miel-aissa` : zéro résultat.
- Le dépôt accessible ici reste `takatakca/MIELAISSA.CA`, qui est un dépôt distinct. Dans celui-ci, PR #1 répond 404 et le commit abrégé `2a7a98a` n'existe pas. Il ne faut pas y appliquer les changements de la PR #1 demandée ni supposer que les deux dépôts sont interchangeables.
- État du dépôt accessible : `main` = `9e5319ec59606fe52d0eca6b5ee07e18a7ed0404`; PR #10 ouverte, non fusionnée, branche `taktak/releve-20261212-reference-mobile`, tête avant le présent ajout `8dadc719c60102b9cebc689ca785dfd5f9990a3b`, base `main`. PR #7 reste également ouverte. PR #10 est le support documentaire utilisé pour consigner ce contrôle; aucun changement de code ni traduction n'a été appliqué.

### Google Drive : accès non disponible dans cette session
- Découverte du connecteur `google-drive` : `DISABLED_BY_ADMIN`, politique `NOT_AVAILABLE`, `installed=false`.
- Aucun outil Google Drive n'est exposé à cette session. Aucun document Drive lu, modifié ou synchronisé ici. Les notes historiques qui indiquent un accès Drive dans une autre session restent de l'historique et ne prouvent pas l'accès actuel.

### Prochaine étape exacte
1. Rétablir l'autorisation GitHub du compte connecté `takatakca` sur le dépôt exact `mwb-resto/miel-aissa` (invitation/collaboration ou connexion du bon compte GitHub). Après restauration, re-vérifier le dépôt, la PR #1, son HEAD et le commit `2a7a98a`; lire ses instructions et fichiers de langue avant toute édition.
2. Laisser la PR #1 ouverte et poursuivre les traductions EN/ES sur sa branche existante; vérifier build/tests du dépôt cible et mettre à jour ses notes, sans fusionner.
3. Demander à l'administrateur de rendre Google Drive disponible pour cette session, puis vérifier les documents avant toute écriture.

Aucun merge, déploiement, achat, paiement, essai payant, signature, courriel, reset ou modification de données personnelles n'a été effectué. Aucun changement de code Miel Aissa n'a été fait faute d'accès au dépôt demandé.

---

## Point de contrôle — 2026-12-13 02:10 EST — Taktak (Claude)

Revérifié en lecture seule à 01:05 puis à 02:10 HNE. **Rien n'a changé depuis le 2026-12-12 14:15**, sauf un contrôle public automatique de plus :
- `main` = `9e5319ec`, inchangé. Santé publique planifiée #49067209118 (2026-12-13 04:33 UTC) : SUCCESS, mais c'est toujours l'avis de déménagement, pas une boutique.
- PR #10 (documentation) : ouverte, sans conflit, CI verte, **aucun commentaire, aucune revue, aucune décision de Matt**.
- GitHub : aucune PR, issue ou branche nouvelle. Drive (dossier Miel Aissa) : rien de nouveau, toujours aucune sauvegarde cPanel ni export WooCommerce.
- Aucune limite affichée (API GitHub : quota restant 13 516).

Rien n'a été fait qui demande Matt : aucune fusion, aucun déploiement, aucune base, aucun paiement, aucun courriel, aucun reset.

**En attente de Matt :**
1. Accord pour fusionner la PR #10.
2. Confirmation de l'autorisation des fusions #8 et #9 du 2026-12-12.
3. Sauvegarde cPanel MochaHost de mielaissa.ca.
4. Accès Coolify et PostgreSQL.
5. Décision sur le paiement.

Note jumelle dans le Drive : Miel Aissa → 6. Site web, hébergement et serveur, « 2026-12-13 02h10 — MIELAISSA — Point de contrôle ».

Signé : Taktak (Claude)

---

## Relève courante — 2026-12-12 14:15 EST — Taktak (Claude, reprise)

**Revérifié à la source (14:08–14:15 EST) :**
- **PR #8 et PR #9 sont fusionnées**, pas par cette session : #8 le 2026-12-12 à 13:55 HNE (`c9ec4975`) et #9 à 13:56 HNE (`5d2b6b26`). La fusion a été faite par le compte `takatakca`. Les commentaires sont signés « ChatGPT » et « Taktak / ChatGPT » ; ils disent que Matt a donné l'autorité des fusions vertes « dans cette conversation » (une autre conversation). Cette session ne peut pas vérifier cette autorisation. Elle n'a rien fusionné et ne fusionne rien.
- `main` = `9e5319ec` (deux commits de documentation après les fusions). CI sur `9e5319ec` : Node #49013633931, CI PHP/JS #49013633890 et santé publique #49013633877, **toutes SUCCESS**. En local sur `9e5319ec` : `npm test` 17/17, typecheck OK.
- Site public : santé publique PASS (page Miel Aissa reconnaissable) ; c'est toujours l'avis de déménagement, pas une boutique.
- Aucune autre PR ouverte, sauf #7 (docs, 2026-12-06, non touchée). Aucune issue nouvelle.
- **Drive :** la sauvegarde cPanel et l'export WooCommerce sont **toujours absents**. Une **première capture d'origine** est apparue (accueil mobile anglais, 2026-05-26) ; elle est consignée dans `docs/SOURCE_PARITY.md`. C'est une référence partielle seulement.
- Note : la relève ChatGPT ci-dessous dit le Drive `DISABLED_BY_ADMIN` dans son environnement. Dans cette session-ci, le Drive est lisible et accessible en écriture, et la note jumelle y est déposée.

**Rien de fait qui demande Matt :** aucune fusion, aucun déploiement, aucune base, aucun paiement, aucun courriel, aucun envoi externe, aucun reset.

**Blocages :**
1. Sauvegarde cPanel MochaHost de mielaissa.ca (fichiers `wp-content` + base MySQL), à déposer en privé dans le Drive Miel Aissa → 6. Elle débloque le clone fidèle et la migration des données.
2. Coolify : ressource PostgreSQL 16+ dédiée et application MIELAISSA (fiche prête dans `docs/COOLIFY_DEPLOY.md`) ; aucun accès agent.
3. Paiement et identité TAKATAK-V1 : fermés tant que le catalogue réel n'est pas importé.
4. Confirmation par Matt, à consigner, de l'autorisation des fusions du 2026-12-12 invoquée par l'autre agent.

Signé : Taktak (Claude)

---

## Relève courante — 2026-12-12 14:02 EST — ChatGPT

**État vérifié après fusions :**
- `main` = `2fc7fc80067d7139386084ec4ce273a70b4f5c27` (note documentaire post-fusion).
- PR #8 fusionnée à `c9ec4975206f18b287980a711c111184bb138730`; PR #9 fusionnée à `5d2b6b269bb6ea9f8507306b26167e0e4b353023`.
- Sur le HEAD main documentaire #2fc7, Node #49013295366 SUCCESS (npm test, typecheck, build et parcours navigateur); CI #49013295380 SUCCESS (PHP 7.4/8.2/8.3, JS et artefact ZIP); public-health #49013295523 SUCCESS. Ce dernier contrôle prouve seulement que la page répond avec un HTML reconnaissable.
- `.github/workflows/deploy.yml` WordPress a été supprimé par PR #8; les workflows actifs restants sont `ci.yml`, `node.yml`, `public-health.yml`. Aucun chemin de déploiement WordPress ne reste dans les workflows.
- PR #9 a livré `scripts/postgres-migration/inventory-wp-dump.mjs` (inventaire hors ligne, comptages seulement) et `preflight.sh` (PostgreSQL transaction READ ONLY; rejette toute autre base), plus les plans/docs. Aucun dump réel n'a été ouvert ni importé; aucune base cible n'a été créée.
- `SITE_RELEASE_PUBLIC=false` reste le défaut documenté dans `.env.example`; checkout fermé/non configuré. Le site LIVE reste l'avis de déménagement statique — ce n'est pas une boutique restaurée.

**Blocages d'acceptation / migration :**
1. Sauvegarde complète MochaHost/cPanel (fichiers + export MySQL) toujours absente de la portée accessible. Elle est indispensable pour un clone fidèle et un inventaire réel avant toute migration.
2. Google Drive est `DISABLED_BY_ADMIN` / `NOT_AVAILABLE`; aucune lecture/écriture/reconnexion Drive n'est disponible ici.
3. Accès à l'application Coolify et à la ressource PostgreSQL 16+ non disponibles; aucun contrôleur/API/onglet authentifié exposé. Les secrets d'exécution restent à saisir par Matt lorsqu'il sera nécessaire.
4. Pas de migration réelle, de déploiement Coolify, de checkout, d'achat ni d'activation de paiement. Ne pas inventer le schéma à partir du prototype rejeté ni exposer des données de la sauvegarde.

Aucun email envoyé, aucun achat/paiement, aucun secret saisi, aucune donnée client, reset ou déconnexion.

— ChatGPT, note de relève; pas signature cryptographique.

## Relève courante — 2026-12-10 10:30 EST — Taktak (reprise)

**Revérifié à la source (10:25–10:30 EST) :**
- `main` = `29b07134`, inchangé. PR #8 (`5297c525`) : ouverte, non fusionnée, fusionnable sans conflit (`clean`), CI Node + PHP vertes, **aucun commentaire, aucune revue, aucune décision de Matt**. PR #7 toujours ouverte, non touchée.
- Santé publique LIVE : run #48462515861 du 2026-12-10 03:12 UTC = PASS (page Miel Aissa reconnaissable). Le contrôle du 2026-12-06 (ocarinaspa #47667226872, 6/6) montre que cette page est **l'avis de déménagement statique**.
- Drive (dossier MAIN → Miel Aissa, recherche plein texte depuis le 2026-12-05) : **aucun fichier d'origine du site ni export WooCommerce n'est arrivé**. Seul ajout : la note de suivi Taktak du 2026-12-10 07:58.

**Constat nouveau :** l'ancienne boutique WordPress n'est plus servie publiquement ; une capture réseau ne rapporterait que l'avis. Les originaux et les données doivent venir d'une **sauvegarde de l'hébergement d'origine (MochaHost, cPanel)**. Le blocage 1 et le blocage 2 deviennent donc une seule demande : la sauvegarde cPanel de mielaissa.ca (fichiers + base MySQL).

**Préparé dans cette reprise (PR empilée sur #8, branche `taktak/preparation-postgres-coolify-20261210`), sans accord requis car rien n'est appliqué :**
- `scripts/postgres-migration/inventory-wp-dump.mjs` : inventaire HORS LIGNE d'une sauvegarde SQL ; n'affiche que des comptes (tables, produits, variations, commandes, coupons, utilisateurs, comptes `_miel_diamonds`), jamais de valeur. Testé sur données synthétiques, test anti-fuite compris.
- `scripts/postgres-migration/preflight.sh` : vérification en transaction READ ONLY de la base cible ; refuse toute URL non PostgreSQL ; masque l'URL. Testé contre un PostgreSQL 16 jetable (PASS) et pour les refus (vide, `mongodb://`, `mongodb+srv://`, `mysql://`), refus ajoutés à `npm test`.
- `docs/POSTGRESQL_MIGRATION.md` (plan sans schéma inventé) et `docs/COOLIFY_DEPLOY.md` (fiche d'application : Dockerfile, port 3000, santé, variables, vérifications LIVE, interdits).
- `.env.example` : ligne `DATABASE_URL` PostgreSQL commentée.
- `npm test` 17/17, typecheck OK.

**Blocages à jour :**
1+2. **Sauvegarde cPanel MochaHost de mielaissa.ca** (fichiers `wp-content` + base MySQL), déposée en privé dans le Drive Miel Aissa → 6. Débloque le clone fidèle ET la migration des données.
3. **Coolify** : ressource PostgreSQL 16+ dédiée + application MIELAISSA (fiche prête dans docs/COOLIFY_DEPLOY.md) ; aucun accès agent.
4. **Paiement / identité TAKATAK-V1** : fermé (503) jusqu'au catalogue réel.
5. **Accord de Matt** pour fusionner #8 puis cette PR.

Signé : Taktak

---

## Relève courante — 2026-12-10 02:50 EST — Taktak

**Règles propriétaire en vigueur (Taktak) :** aucun achat ; aucun envoi externe sans le oui de Matt, item par item ; LIVE seulement (rien de déclaré « fait » sans preuve en production) ; **aucun WordPress** ; **MongoDB interdit — PostgreSQL sur Coolify seulement**. Ces règles prévalent sur les notes plus anciennes ci-dessous, notamment sur le périmètre « plugin WordPress » et le workflow de déploiement SSH.

**État vérifié au départ (2026-12-05 → 2026-12-10) :**
- `main` = `29b07134` (fusion de la PR #3 le 2026-11-14 ; le prototype éditorial qu'elle contient reste **rejeté** par le propriétaire — voir SOURCE_PARITY.md). Aucun nouveau commit sur `main` depuis.
- PR ouverte : #7 (docs, analyse concurrentielle, 2026-12-06) — non touchée par cette session.
- Issues #1 et #4 fermées « not planned » le 2026-11-29 **sans commentaire d'explication** ; leurs blocages (originaux du site, export WooCommerce, accès d'hébergement, scope TAKATAK-V1) ne sont **pas résolus** pour autant.
- CI GitHub : Node, PHP et santé publique vertes sur `29b07134` ; santé publique quotidienne verte jusqu'au 2026-12-08. La santé publique prouve seulement que la page répond, pas qu'une boutique fonctionne.
- Localement sur `29b07134` : `npm ci`, `npm test` (9/9), `npm run typecheck`, `npm run build` réussis ; `/api/health` du serveur compilé = 200, `checkout: not_configured`. Test navigateur : 1/3 local (API) ; les 2 parcours visuels exigent Chromium, dont le téléchargement est refusé par le réseau de cet exécuteur — preuve attendue de la CI GitHub.

**Fait dans cette session (PR `taktak/regles-postgres-sans-wordpress-20261210`) :**
- Retrait de `.github/workflows/deploy.yml` (publication SSH du plugin WordPress, jamais activée : `MIELAISSA_DEPLOY_ENABLED` jamais à `true`, jobs toujours « skipped »). Plus aucun chemin du dépôt ne peut publier vers WordPress. Retour arrière : `git revert` du commit.
- Nouveau garde `tests/node/stack-rules.test.mjs` (exécuté par `npm test` et donc par la CI Node) : refuse toute dépendance MongoDB/WordPress/WooCommerce (package.json + lockfile), tout appel `mongodb://`, `wp-json`, `wp-admin`, `xmlrpc.php` ou API WooCommerce dans `src/`, toute URL de base déclarée non PostgreSQL dans `.env.example`, et tout workflow qui publierait vers WordPress.
- Le code du plugin `wordpress/` et sa CI PHP restent **en lecture seule comme référence historique** (fidélité `[mielaissa_points]`, `_miel_diamonds`, `/en-ca/games/`) ; aucun développement WordPress ne doit y être fait.

**Blocages (propriétaire / accès) — le reste du travail continue sans eux :**
1. **Originaux du site** (HTML rendu, CSS, polices, médias, captures bureau/mobile) : mielaissa.ca est refusé par le proxy réseau de cet exécuteur (HTTP 403 au CONNECT) ; WebFetch ne lit pas le site (robots.txt injoignable) ; web.archive.org est bloqué. Sans eux, le clone fidèle ne peut pas être fait sans inventer. Geste : autoriser `mielaissa.ca` dans les domaines réseau de la session, ou déposer une capture/sauvegarde du thème dans le Drive MAIN → Miel Aissa.
2. **Export WooCommerce** (produits, variations, stock, clients, commandes, coupons, fidélité) : absent. Requis avant toute base PostgreSQL : on ne crée pas de schéma ni de données inventées.
3. **Coolify** : aucune application MIELAISSA ni base PostgreSQL vérifiée ; aucun accès à coolify.takatak.ca depuis cet exécuteur. Geste : créer l'app (Dockerfile du dépôt) + une base PostgreSQL Coolify, ou donner l'accès.
4. **Paiement / identité TAKATAK-V1** : `/api/checkout` reste fermé (503) jusqu'à catalogue et taxes réconciliés ; aucun achat ni paiement test effectué.

**Prochaine action exacte :** dès que (1) est levé, lancer `npm run capture` puis `npm run audit:reference`, remplacer le prototype rejeté par les composants fidèles, comparer page par page. Dès que (2) et (3) sont levés, écrire le schéma PostgreSQL et l'import à partir de l'export réel, sur Coolify, avec restauration testée.

Signé : Taktak

---

## Relève courante — 2026-11-07 11:00 UTC — Codex — ChatGPT Work

- Reprise exclusive et séquentielle depuis main `b122567cdaa8eeeac75caf679462c19d25c582ba` : PR #2 historique puis branche complète PR #5 `c910f8d80468a1622cd52051374bba0de33500b1` (incluant les deux commits Apache/diagnostic absents du snapshot PR). Les anciennes notes ci-dessous sont conservées comme historique.
- Source préparée : notice optionnelle PHP 1.0.1 limitée à GET/HEAD de l'accueil canonique sans query ; POST/actions panier/AJAX, pagination, administration, preview et feed traversent WordPress. HEAD sans corps. Snippet Apache limité GET/HEAD et query vide. Aucun changement au HTML statique ni au plugin WooCommerce existant.
- Validation : test comportemental de 21 requêtes PHP isolées ajouté au contrôle existant ; matrice GitHub PHP 7.4/8.2/8.3, JavaScript et ZIP attendue avant fusion. PHP absent de cet exécuteur local : aucun succès PHP local inventé. Résultats et SHA final seront consignés dans le reçu de PR et le journal Drive sans boucle de commits documentaires.
- Production observée AVANT intervention : `https://mielaissa.ca/` et `https://www.mielaissa.ca/`, HTTP 200, 2565 octets, SHA256 `0537fb3877623e231686385c46cb2278602636f055f4353ab116664cbb769844`, exactement le HTML `deploy/legacy-notice/index.html`. La notice était déjà en ligne ; cette session ne l'a pas déployée. CTA transfert observé sur le formulaire public TAKATAK, sans soumission ni preuve de réception d'un lead.
- Aucun accès WordPress/cPanel/SSH, WP_ROOT, staging ou backup restaurable actuellement vérifié pour cette cible. Aucune application Coolify associée trouvée sur les deux contrôleurs consultés. DNS observé `209.42.24.127`. Ne pas traiter cette page statique comme preuve de santé MySQL, commandes, plugin activé ou checkout. Aucun déploiement WordPress/MU-plugin/Apache, aucune activation de flag, aucun changement DNS/mail/données/identité effectué.
- PR #3 reste draft : prototype Node rejeté, fidélité et migration commerciale non acceptées (#4). L'autorisation de poursuivre existe ; les originaux, l'accès à l'installation et les validations techniques manquent. Préserver source, fidélité `[mielaissa_points]`, `_miel_diamonds` et `/en-ca/games/`. Aucun remplacement visuel inventé.
- Prochaine action : vérifier CI candidate, fusionner la source examinée, vérifier main CI et health public, puis reçu signé. Reprendre #1/#4 uniquement avec preuve des dépendances techniques ; ne pas déclarer la migration ou les paiements terminés.

Signature : Codex — ChatGPT Work.
## 2026-10-30 23:58 — Codex — assistant OpenAI — Capture fidèle v2

AVANT : relu la directive de fidélité, vérifié l’état du dépôt et l’accès réseau ; source toujours non autorisée dans cet exécuteur. Note préalable GitHub PR #3 et NOTEPAD Drive.

PENDANT : étendu la récupération aux fichiers CSS du thème/page builder, imports CSS récursifs, polices, images responsive et lazy, scripts publics et médias statiques même origine. Octets originaux inchangés, SHA256 et redirections conservés. Aucun script exécuté ; aucune connexion, commande ou écriture WordPress. Les ressources tierces, manquantes, en erreur ou au-delà des limites rendent la capture incomplète. Queries de version uniquement sur assets publics ; pas de tokens privés conservés dans les rapports de dépendances manquantes.

APRÈS : 9 tests locaux réussis et typecheck réussi. Un vérificateur d’archives détecte altérations et chemins sortant de l’archive. Il ne valide jamais le clone visuel ni la reprise transactionnelle à partir d’une simple empreinte. CI de la révision publiée à vérifier dans la PR. Le build public du prototype rejeté reste bloqué. Aucun visuel inventé, aucune capture live prétendue, aucun déploiement.

Commandes à utiliser seulement depuis un accès réseau autorisé à mielaissa.ca :

```
npm run capture
npm run audit:reference -- /chemin/prive/vers/la/capture
```

Sorties : migration-private/TIMESTAMP/manifest.json, pages/ et assets/, gitignorés. Valeur `complete` = couverture des ressources statiques découvertes, pas preuve d’exhaustivité du site/SEO ni de fidélité fonctionnelle. L’audit garde `visualParityVerified:false` et `transactionalMigrationComplete:false`.

Limites restantes : styles Google Fonts/CDN ou widgets tiers à inventorier avec des accès dédiés, pages privées non parcourues, médias sans extension et URLs à paramètres non reconnus à examiner, captures bureau/mobile réelles et export Woo à récupérer. Ne pas envoyer les archives brutes contenant du HTML dans GitHub. La prochaine étape reste l’acquisition réelle des originaux puis leur conversion en composants Node fidèles au source.

---

## Directive propriétaire — copie fidèle du site existant — 2026-10-30 23:52

**Signé : Codex — assistant OpenAI.** Le propriétaire a rejeté la refonte ambre/crème et demande un clone fidèle de https://mielaissa.ca/ en Node.js. Ce correctif de périmètre prévaut sur les comptes rendus plus anciens ci-dessous.

- Garder le projet existant : marque/logo, disposition, menus, ordre des sections, textes, produits, parcours, pages et fonctions. Ne pas substituer une nouvelle direction artistique ou une nouvelle sélection de fonctions.
- Les améliorations d’images sont autorisées si elles préservent l’identité et les produits réels. Pas de faux emballage, de nouvelle marque ou d’illustrations remplaçant arbitrairement les photos.
- Le prototype éditorial actuel et ses captures sont **rejetés comme cible de migration**. Les CI vertes prouvent son fonctionnement technique, pas la ressemblance ni l’acceptation. Ne pas le publier comme clone terminé.
- Les anomalies du site source (contenu ALKA-O, doublons, redirections) doivent être relevées, sans réécriture/suppression autonome. Toute correction fonctionnelle ou de contenu doit rester distincte de la conversion fidèle.
- Première dépendance : récupérer le HTML rendu, les CSS du thème/page builder, polices et médias originaux, plus des captures source bureau/mobile. Sans ces éléments, ne pas inventer les styles manquants ni prétendre une copie visuelle exacte.
- Accès revérifiés : réseau de l’exécuteur restreint sans mielaissa.ca ; outil navigateur associé non exposé, connexion Opera antérieure en demande de reconnexion ; recherche Drive par noms MIELAISSA/Miel Aissa ne trouve pas de sauvegarde du thème. Les exports commerciaux restent aussi à obtenir.
- Prochaine action : acquérir les fichiers/captures par un accès autorisé, remplacer le prototype par les composants reproduisant le source, puis comparer chaque page et parcours aux références. Autorisation déjà donnée, aucune nouvelle refonte proposée.

---

# Migration Node.js — priorité actuelle (2026-10-30)

**Codex — assistant OpenAI.** Le propriétaire a explicitement demandé le remplacement de WordPress par une solution Node.js dans ce dépôt. Les notes anciennes ci-dessous décrivent le périmètre historique du plugin, désormais dépassé pour le développement. Elles restent utiles pour préserver la boutique et le retour arrière.

Voir **docs/NODE_MIGRATION.md** pour l'inventaire réel, les sources lues, le code livré, les accès manquants et l'ordre de bascule. Branche : `feat/node-storefront-20261030`. Application Node développée, publication de production **non effectuée**. Données transactionnelles toujours dans WordPress. Nouvelle identité TAKATAK non provisionnée, paiement fermé (503), photos/logo originaux à récupérer. Le plugin existant n'est pas la cible de publication Node.

### Vérifications locales de cette tranche

- npm test : 3/3 tests de capture/import réussis.
- npm run typecheck : réussi ; ancien cache généré .next/dev déplacé hors de l’arbre après déplacement du layout de langue.
- npm run build : réussi, serveur standalone Node démarré sur port 4180.
- PLAYWRIGHT_EXISTING_SERVER=1 npm run test:browser : 3/3 réussis contre le build compilé, parcours 390 et 1440 px + API/redirect/noindex/404. Pas de réseau tiers ni erreur JavaScript dans ces parcours.
- Captures locales /tmp/mielaissa-home-390.png, -1440.png, /tmp/mielaissa-business-390.png, -1440.png ; rendu mobile et bureau inspecté.
- Premier contrôle dev : HMR local refusé par l’origine Next ; allowedDevOrigins local explicite ajouté, sans élargir les origines de production. Premier test de redirection ajusté pour distinguer normalisation du slash final et langue.
- Contrôle PHP local indisponible : php: command not found. La CI historique multi-PHP demeure inchangée ; contrôler sa conclusion sur GitHub.
- Aucun test de paiement, commande, identité ou import clients en production. Aucun déploiement public.

## Preuve GitHub et remise — 2026-10-30 — Codex — assistant OpenAI

PR #3 : https://github.com/takatakca/MIELAISSA.CA/pull/3 (draft, non mergée). Révision fonctionnelle e4a1dc4ae634180410ba37c54782c4b54fb70cbf : CI Node 41049533489 **success**, CI historique multi-PHP 41049533336 **success**. Tests navigateur compilé 3/3, tests de capture/import 3/3 ; build et typecheck réussis. Langue HTML vérifiée côté serveur FR/EN. Les captures, le code source ZIP et le guide ont été déposés dans le Drive privé MAIN → Miel Aissa → 6. Site web, hébergement et serveur ; parents et partage privé relus. NOTEPAD, journal quotidien et addendum Opérations signés. La présente mise à jour est documentaire ; relire la CI du HEAD suivant pour son statut exact.

Aucun déploiement, aucune suppression WordPress. BLOC-MIEL-MIGRATION : originaux et export Woo complet, sauvegarde restaurable/cible Node, réconciliation transactionnelle et scope MIELAISSA dédié dans TAKATAK-V1. Prochaine action : obtenir ces sources privées via les connecteurs/identités autorisés, compléter capture/reprise sans refaire la vitrine, vérifier le staging transactionnel, puis basculer avec rollback. Autorisation propriétaire de développer et migrer déjà donnée ; pas besoin de la redemander.


---

# Relève immédiate — 16 octobre 2026 (dernier état)

> **2026-11-05 — TAKATAK migration notice (new separate PR):** Added optional MU-plugin and standalone notice, NOT deployed. The existing WordPress store remains the source of truth; no access to live WP/cPanel is verified. See [safe activation and rollback](TAKATAK_LEGACY_NOTICE.md). Do not mistake PR merge for publication.

**Dépôt et branche :** `takatakca/MIELAISSA.CA`, `main`. **Point de départ vérifié :** `5f87d1eb32a40c90a8b0803f9122d7dee9129be9`.
**Dernier commit fonctionnel poussé :** `8b8b2cffde8ba13f0aa26e8d40d1d9ad958bb720` (plugin v0.2.7). **Pour le SHA de cette relève**, consulter le HEAD réel de `main` après publication.

## Dernière tâche terminée

- Correctif `570afec6` : exceptions de recherche et de statut coupon, ainsi que de visibilité produit interceptées.
- Correctif `049450db` : manifeste SHA256 de TOUS les fichiers de l'extension vérifié après staging et après activation, au lieu du seul fichier PHP ; script `scripts/plugin-manifest.sh` et tests `scripts/test-plugin-manifest.sh`.
- Correctif `2cfef81a` : le contrôle public `public-health.yml` s'exécute sur chaque push main et quotidiennement, indépendamment de l'activation WordPress.
- Correctifs `c5aac93e` et `8b8b2cff` : erreurs individuelles de produit isolées et préparation des cartes de produits avant le rendu ; affichage d'un message explicite si aucune carte valide n'existe. Pas de clients, commandes ou stock modifiés.

## Vérifications réellement effectuées

- GitHub CI `38848544219` sur `570afec6` : **success**.
- GitHub CI `38848652264` sur `049450db` : **success** (PHP 7.4/8.2/8.3, JS, manifest checks, ZIP).
- GitHub Actions public health `38848751393`, `38848854010` et `38848959851` : **success** ; le site public répond, sans preuve d'activation du nouveau plugin.
- CI `38848854034` sur `c5aac93e` : **success**.
- CI du dernier commit fonctionnel `8b8b2cff` : exécution `38848959841` ; **consulter la conclusion actuelle avant toute publication** (encore en cours lors de la rédaction).
- Le déploiement SSH a encore été **skipped** : `MIELAISSA_DEPLOY_ENABLED` non activé. Aucun déploiement du nouveau plugin n'a été confirmé.

## Dernière tâche en cours et problème bloquant

Exécuter des vérifications WordPress/WooCommerce sur un site de staging **réel**. Aucun chemin `WP_ROOT`, accès cPanel/SSH/wp-admin, sauvegarde restaurable, URL staging ou compte de test n'a été vérifié par les outils accessibles ici. Les pistes historiques MochaHost ne constituent pas un accès. Ne pas inventer ces paramètres, ne pas changer le DNS, ne pas remplacer le thème, les données clients, le système fidélité ou le panier.

## Fichiers modifiés dans cette session

- `wordpress/wp-content/plugins/mielaissa-storefront/mielaissa-storefront.php`
- `tests/smoke.php`
- `.github/workflows/deploy.yml`
- `.github/workflows/public-health.yml`
- `scripts/plugin-manifest.sh`, `scripts/test-plugin-manifest.sh`, `scripts/check.sh`
- Documents de statut et de relève.

## Accès nécessaires et action suivante exacte

1. Revalider le HEAD main et les résultats GitHub CI/health/deploy de la dernière révision.
2. Via un accès cPanel/SSH **autorisé**, découvrir la vraie racine WordPress associée à `mielaissa.ca`, vérifier `wp option get home`, versions PHP et WooCommerce, thème et personnalisation fidélité.
3. Sauvegarder fichiers et SQL, tester le retour arrière sur staging et installer le ZIP d'extension uniquement en staging.
4. Activer la page de prévisualisation avec `[mielaissa_storefront]` et `[mielaissa_offers]`; exécuter `wp --path=CHEMIN_REEL eval-file /CHEMIN_REPO/scripts/wordpress-smoke.php`, vérifier responsive, inventaire, coupons, paiement test et fidélité.
5. Après cette preuve et l'accord d'exploitation : configurer les variables/secrets SSH dans GitHub, activer `MIELAISSA_DEPLOY_ENABLED`, constater le manifeste SHA256 distant et l'activation WordPress. Consigner SHA du site et preuves dans docs et issue #1.

---

# Reprise technique finale de la session — 15 octobre 2026

**Dépôt / branche :** takatakca/MIELAISSA.CA / main.
**Base relue :** 35992b1232462f89fda47e5314ac9b0600217885.
**Dernier commit de code poussé avant ce document :** f147360713a67bcac72c6cff3e8e345c31e80335.
**HEAD de documentation :** consulter main sur GitHub, car son SHA n'existe qu'après la création de son propre commit.

**Dernière tâche terminée :** robustesse contre erreurs internes WooCommerce (v0.2.4), tests d'exception de catalogue/coupons, vérification tardive du vrai HEAD distant de main pour rejeter toute publication d'un commit devenu obsolète.

**Tâche en cours :** validation des dernières GitHub Actions, puis déploiement en staging après obtention des accès réels au WordPress.

**Fichiers modifiés depuis le précédent handoff :**
- wordpress/wp-content/plugins/mielaissa-storefront/mielaissa-storefront.php
- tests/smoke.php
- .github/workflows/deploy.yml
- docs/AGENT_HANDOFF.md, docs/PROJECT_STATUS.md, docs/TASK_QUEUE.md, docs/DEPLOYMENT.md, docs/DECISIONS.md

**Vérifications exécutées :** GitHub Actions CI run 38791678148 **success** sur le code 33c29d4dc99b77fdf81c3d32dcc55d6bf464cb98 ; PHP 7.4, 8.2, 8.3, JS, ZIP et scénarios de récupération contrôlée. La CI pour f1473607 était en cours à la rédaction : inspecter les runs actuels sur GitHub, et corriger en cas d'échec.

**Problèmes connus / état du déploiement :** aucun accès vérifié à la racine WP_ROOT, au compte wp-admin, à une sauvegarde/restauration ou à un staging. Le déploiement SSH est configuré mais **désactivé/ignoré** ; aucune activation de plugin ni tests réels checkout confirmés. Le contrôle public confirme seulement la disponibilité du site existant.

**Accès nécessaires :** WordPress/admin autorisé, SSH avec clef et known_hosts confirmés, root WP-CLI vérifié par `home`, sauvegardes restaurables, permission d'installer le plugin et de tester les shortcodes.

**Action exacte suivante :** 1. Vérifier dernier HEAD main et succès CI, 2. trouver WP_ROOT via accès SSH/cPanel autorisé et option WordPress home, 3. sauvegarder/valider restauration sur staging, 4. installer l'extension ZIP et exécuter le smoke WP-CLI read-only, 5. valider catalogue, offres, fidélité, panier, checkout, 6. configurer les variables/secrets de publication, activer et observer le déploiement, enregistrer SHA distant + URL et fermer issue #1 seulement avec les preuves.

---

# Session complémentaire — 15 octobre 2026 (dernière relève)

**Dépôt/branche** : takatakca/MIELAISSA.CA / main
**Point de départ vérifié** : 35992b1232462f89fda47e5314ac9b0600217885
**Dernier commit de CODE poussé avant cette relève** : be6e596bbf269fd99225db3e7d6e3b471e2ebc5a
**La révision de la présente relève** : voir le HEAD GitHub de main ; le SHA de ce fichier ne peut pas être connu avant son commit.

## Dernière tâche réalisée et preuves

- Sécurisation du workflow privilégié GitHub workflow_run : uniquement un CI push vert de la branche main et du dépôt propriétaire, correspondant à la révision actuelle.
- Validation SSH maintenant compatible avec des racines cPanel à points telles que /home/USER/mielaissa.ca ; rejet de ../, répertoires ambigus, ports invalides et hôtes dangereux.
- Préflight WordPress distant **avant** tout transfert : exige WP-CLI, les répertoires WordPress et un `home` strictement égal à mielaissa.ca ou www.mielaissa.ca. Échec fermé en cas de cible erronée ou de WP-CLI absent.
- Check de santé du site public séparé du déploiement, planifié chaque jour dans .github/workflows/public-health.yml, sans donnée client. Il n'atteste PAS l'activation du plugin.
- Correction du catalogue : requête officielle WooCommerce `visibility=catalog` avant `limit`, test de régression ajouté. Extension v0.2.3.
- CI GitHub Actions **réussies** : commit 4cbabffe (run 38790908812), 831bfbf5 (run 38791128612), be6e596b (run 38791232939). CI multi-PHP/JS/ZIP + contrôles shell.

## Fichiers modifiés

.github/workflows/deploy.yml ; .github/workflows/public-health.yml ; scripts/validate-wordpress-root.sh ; scripts/test-deployment-config.sh ; scripts/public-health.sh ; scripts/check.sh ; wordpress/wp-content/plugins/mielaissa-storefront/mielaissa-storefront.php ; tests/smoke.php ; docs/AGENT_HANDOFF.md et autres docs de suivi.

## Dernière tâche en cours / blocages connus

**Tâche en cours** : retrouver l'installation WordPress réelle et préparer une installation en staging avec sauvegarde contrôlée. Elle est bloquée faute de preuve des accès à l'hébergement, de WP_ROOT identifié et d'un plan de restauration vérifié.

**Déploiement** : GitHub CI vert ; workflow distant délibérément skipped (MIELAISSA_DEPLOY_ENABLED non activé). Pas de preuve de transfert du plugin, d'activation wp-admin ou d'essai checkout. Le site public existant répond, mais sa disponibilité ne prouve pas que la nouvelle extension est installée.

**Accès nécessaires, sans secrets dans Git** : compte cPanel/SSH réellement autorisé pour mielaissa.ca ; WP-CLI pour lire l'option home et la liste des plugins ; sauvegarde/restauration ; staging WordPress/WooCommerce ; vérification de host key SSH ; variables et secrets MIELAISSA_* ; validation de la page qui recevra le shortcode.

## Action exacte à exécuter lors de la prochaine reprise

1. Relire AGENTS.md, ce fichier, HEAD GitHub main et dernier CI/deploy.
2. Via accès à l'hébergement confirmé, trouver les dossiers wp-config.php en lecture seule et vérifier chaque site avec `wp --path=CHEMIN option get home`. Ne jamais supposer le chemin.
3. Sauvegarder WordPress + base et tester la restauration, installer l'archive GitHub ZIP sur staging, activer les deux extensions, exécuter `wp --path=CHEMIN eval-file /CHEMIN/scripts/wordpress-smoke.php`.
4. Vérifier la fidélité, l'expérience mobile, les coupons, variations, paiement test, commandes et reprise en cas d'incident.
5. Après ces vérifications seulement, configurer et activer MIELAISSA_DEPLOY_ENABLED, observer le job SSH et consigner l'empreinte distante, l'activation de l'extension, le lien de page et la version en production.

---

# Relève obligatoire — MIELAISSA.CA

**Date de session :** 15 octobre 2026.
**Dépôt :** takatakca/MIELAISSA.CA.
**Branche de publication :** main.
**État GitHub lu au départ :** ac9431257927712507b7a8bb9a637f4da632d7dc.
**Dernière révision de code connue avant cette relève :** 055be0dbca7ea7c7af6d25c6a631082c5f8e9d9b. Après le commit de documentation, la référence canonique est le **HEAD distant de main**, à relire (le SHA de cette page ne peut pas anticiper son propre commit).

## Dernière tâche terminée

- Version plugin 0.2.0 : produit visible uniquement, étiquette de stock, coupons non publiés/expirés/épuisés ignorés.
- Tests supplémentaires et protection du déploiement.
- CI étendue à PHP 7.4/8.2/8.3 et node --check ; package ZIP avec vérification unzip.
- Constitution de la documentation AGENTS, PROJECT_STATUS, TASK_QUEUE, AGENT_HANDOFF, DEPLOYMENT, DECISIONS.

## Tâche en cours

Validation des nouveaux workflows GitHub Actions sur le dernier main. La tâche suivante dépend ensuite de l'accès réel au WordPress de Miel Aissa, absent du dépôt.

## Fichiers modifiés pendant la session

- wordpress/wp-content/plugins/mielaissa-storefront/mielaissa-storefront.php
- wordpress/wp-content/plugins/mielaissa-storefront/assets/storefront.css
- tests/smoke.php
- .github/workflows/ci.yml
- .github/workflows/deploy.yml
- AGENTS.md
- docs/PROJECT_STATUS.md, TASK_QUEUE.md, AGENT_HANDOFF.md, DEPLOYMENT.md, DECISIONS.md
- README.md (s'il est modifié dans la même série de commits)

## Vérifications et preuves

- Session précédente : CI réussite pour ac943125 ; déploiement SSH ignoré.
- Cette session : inspecté tree GitHub, code PHP/JS, les derniers runs, PR (aucune) et issue #1 (ouverte), site public existant.
- Relire les **derniers** résultats CI sur GitHub après chaque commit ; un état “queued” ne vaut pas réussite.
- Commandes exécutées par GitHub CI : bash scripts/check.sh ; node --check ; zip / unzip -t lorsque les jobs passent.
- Les smoke tests utilisent des objets simulés WordPress/WooCommerce ; ils ne prouvent pas l'intégration réelle.

## Erreurs / risques / blocages

- Le dépôt ne contient pas la racine WordPress réelle, des identifiants, une sauvegarde, les variables/secrets SSH ou la preuve d'activation du plugin.
- Les commandes de paiement et données clients ne doivent jamais être utilisées comme terrain de test sauvage.
- WordPress PHP et WooCommerce de production non inventoriés.
- Le déploiement est volontairement **désactivé tant que MIELAISSA_DEPLOY_ENABLED n'est pas true** ; ne pas déclarer publication réussie.
- Le nouveau workflow doit être surveillé après publication des fichiers ; corriger toute erreur CI avant une activation.

## Accès nécessaires (ne pas stocker de secrets ici)

- Autorisation et accès lecture admin WordPress / état WooCommerce pour préflight et staging.
- Cible SSH dédiée (host, port, utilisateur, WP_ROOT), host key validée, autorisation d'installation de la clé de déploiement.
- Accès aux sauvegardes/restauration et confirmation de la page qui doit recevoir les shortcodes.

## Prochaine action exacte

1. Ouvrir GitHub main HEAD et les workflows CI/deploy de ce SHA ; corriger immédiatement les erreurs.
2. Si CI est verte, consulter issue #1 et retrouver les paramètres d'hébergement dans une source autorisée.
3. Préparer staging + sauvegarde WordPress ; tester réellement WooCommerce, ensuite seulement activer MIELAISSA_DEPLOY_ENABLED et vérifier le résultat live.
4. Réécrire ce fichier avec les vrais résultats et le SHA de la dernière révision en cours à chaque nouvelle session.

## Contexte retrouvé durant cette session

- Indice historique d'hébergement (octobre 2026) : MochaHost / cPanel bolonca / s3650.can1.stableserver.net, migration vers Reseller 15. Il faut revalider le site et sa racine WordPress via accès autorisé ; ne pas supposer /home/bolonca/public_html.
- Boutique personnalisée auparavant avec fidélité [mielaissa_points], métadonnée privée _miel_diamonds, navigation /en-ca/games/ ; ne pas casser ni migrer ces fonctions sans audit.
- Script de validation WordPress ajouté : scripts/wordpress-smoke.php ; à exécuter sur staging par wp eval-file ; scripts/check.sh en contrôle seulement la syntaxe tant que WordPress n'est pas accessible.
- Dernier commit de code déjà poussé durant cette reprise : 340a671065a4325ad4a1832c1b183f36d448679a (refactorisation du préfixage WordPress). Vérifier le HEAD après ce commit documentaire.


## Compte rendu technique de fin de cycle (2026-10-15)

- Dernier commit de code connu avant ce document : 4a5f0efa72045ac3aa719ea40941a37ae17d64cf ; récupérer impérativement le nouveau HEAD distant car ce fichier est versionné dans un commit postérieur.
- Versions livrées : plugin 0.2.2, vérifications d'éligibilité formulées explicitement, noms de fonctions distinctifs, gestion d'indisponibilité WooCommerce.
- Fichiers supplémentaires : tests/no-woocommerce.php, scripts/wordpress-smoke.php ; scripts/check.sh inclut les deux vérifications de syntaxe et la vérification sans WooCommerce.
- Workflow .github/workflows/deploy.yml : sélection HEAD main validé, staging de fichiers, ancien plugin conservé, checksum SHA256 et restauration en cas de discordance.
- CI confirmées réussies pour 6fb56d803cb7a8521cb0d7b662c0fd7607b83bf4, 340a671065a4325ad4a1832c1b183f36d448679a, 33c6f462e2303a86b5aa34acd18fe7d3a5988b8d et 89682eb746cc8494140243f45d2943adaff90d35. Les révisions ultérieures requièrent une consultation des runs, pas une supposition.
- Déploiement réel : NON EFFECTUÉ / NON VÉRIFIÉ. GitHub deploy job ignoré faute de paramètres d'activation. Aucun accès confirmé à WP_ROOT, wp-admin, SSH ou sauvegarde. Site public inchangé.
- Tâche bloquante suivante : localiser la véritable installation WordPress de mielaissa.ca via les accès autorisés du compte d'hébergement, vérifier backup + staging, puis exécuter scripts/wordpress-smoke.php, activer le déploiement contrôlé et vérifier la page publique.


## Dernière correction vérifiée avant mise à jour de relève

- Défaut détecté par CI sur 4a5f0efa et 023a8266 : le double de WordPress sans WooCommerce ne déclarait pas absint(), fonction native de WordPress.
- Correction réalisée dans tests/no-woocommerce.php : commit 603a7a6027d6548863cd92a8179f7f54bf96f209.
- **Preuve de validation** : GitHub Actions run 38777390418, CI success : PHP 7.4, PHP 8.2, PHP 8.3, JavaScript, package ZIP.
- Mesure sécurité finale : .gitignore protégeant wp-config.php, exports SQL, journaux, archives et fichiers .env, commit d3f5e6251c16bba3ff03ea174cc699c6991b7f54.
- Aucune activation réelle de l'extension n'a été observée. Workflow distant désactivé ou ignoré, même si la CI est verte.
- **État nécessaire à la relève :** la prochaine tâche exécutable dans un environnement disposant d'accès est la découverte de WP_ROOT confirmé dans cPanel/SSH, restauration possible, staging et test WP-CLI read-only ; ensuite déploiement sur la cible vérifiée. Ne pas réimplémenter les fonctionnalités déjà codées.
- Avant de reprendre, relire le commit HEAD distant postérieur à ce document ; le SHA de la documentation est auto-référentiel et se lit dans Git, pas en l'écrivant avant son propre commit.

## 2026-12-30 — Claude (cloud) : dépendance cheerio

Branche `claude/cheerio-devdep-20261230`, sans PR, non fusionnée, aucun déploiement. `cheerio` 1.2.0 passe en devDependencies (utilisé seulement par `scripts/node/reference-assets.mjs`). `npm audit --omit=dev` : 0 ; audit complet : 8 hautes et 1 modérée restantes. 49 tests Node, 3 navigateur (CHROMIUM_PATH), typecheck, build, `scripts/check.sh` verts. CI non lancée.
