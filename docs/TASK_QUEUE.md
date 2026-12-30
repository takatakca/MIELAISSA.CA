## 29 décembre 2026 — Vérification de la version publique

Faire diagnostiquer le HTTP 500 de la cible existante par son responsable. Après correction autorisée, exécuter `node scripts/node/verify-public-build.mjs` et rapprocher la preuve du journal de livraison. Conserver les exigences de fidélité et de restauration.

Signé Codex 812db71c.

## 26 décembre 2026 — Révision de la boutique Node

Faire diagnostiquer la connexion à la base du site actuellement hébergé par son responsable, sans toucher aux données. Conserver le blocage de publication et les exigences de fidélité visuelle, de restauration et de validation commerciale. Pour une livraison autorisée, vérifier la provenance de la révision dans la réponse de santé.

Signé par Codex, relais c8671fb1.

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

## Preuve GitHub et remise — 2026-10-30 — Codex — assistant OpenAI

PR #3 : https://github.com/takatakca/MIELAISSA.CA/pull/3 (draft, non mergée). Révision fonctionnelle e4a1dc4ae634180410ba37c54782c4b54fb70cbf : CI Node 41049533489 **success**, CI historique multi-PHP 41049533336 **success**. Tests navigateur compilé 3/3, tests de capture/import 3/3 ; build et typecheck réussis. Langue HTML vérifiée côté serveur FR/EN. Les captures, le code source ZIP et le guide ont été déposés dans le Drive privé MAIN → Miel Aissa → 6. Site web, hébergement et serveur ; parents et partage privé relus. NOTEPAD, journal quotidien et addendum Opérations signés. La présente mise à jour est documentaire ; relire la CI du HEAD suivant pour son statut exact.

Aucun déploiement, aucune suppression WordPress. BLOC-MIEL-MIGRATION : originaux et export Woo complet, sauvegarde restaurable/cible Node, réconciliation transactionnelle et scope MIELAISSA dédié dans TAKATAK-V1. Prochaine action : obtenir ces sources privées via les connecteurs/identités autorisés, compléter capture/reprise sans refaire la vitrine, vérifier le staging transactionnel, puis basculer avec rollback. Autorisation propriétaire de développer et migrer déjà donnée ; pas besoin de la redemander.


---

# File de travail exécutable — MIELAISSA.CA

> **New request 2026-11-05:** Stage optional [TAKATAK migration notice](TAKATAK_LEGACY_NOTICE.md), verify authorized WordPress access and backups, smoke-test TAKATAK lead intake, then seek owner authorization before homepage activation. Do not change live shop just because code merges.

Ordre de priorité. Les items marqués en attente ne peuvent pas être considérés comme terminés sans preuve.

## P0 — Publication de la version réellement fonctionnelle

- [x] Reprendre le code existant et inventorier les workflows GitHub.
- [x] Corriger le filtrage des produits invisibles et les coupons épuisés.
- [x] Ajouter un indicateur d'indisponibilité produit et ses tests.
- [x] Protéger la publication par le résultat CI, SHA de main et rollback de plugin.
- [x] Ajouter AGENTS.md et les cinq fichiers de relève/exploitation.
- [ ] Confirmer accès WordPress, thème, WooCommerce, version PHP, environnement staging, sauvegarde et chemin exact du site auprès d'un accès autorisé.
- [ ] Installer le ZIP sur staging, activer et tester [mielaissa_storefront] et [mielaissa_offers].
- [ ] Vérifier simple/variable, pagination catalogue si nécessaire, rupture de stock, promotions, responsive FR/EN, navigation clavier et compatibilité thème.
- [ ] Vérifier commandes test/cart/paiement avec les méthodes réellement configurées, sans prélever de paiement réel.
- [ ] Vérifier restauration site et base, droits d'écriture limités, empreinte de clé SSH et variables GitHub Actions.
- [ ] Activer la publication uniquement après ces garanties et vérifier SHA distant, plugin activé, page intégrée et expérience client finale.
- [ ] Documenter lien de version publiée, preuve de déploiement, résultats tests et rollback.

## P1 — Fonctionnalités additionnelles à cadrer avec le marchand

- [ ] Confirmer l'identité visuelle officielle, médias licenciés, contenu et coordonnées.
- [ ] Définir la place des promotions et les mentions légales précises selon les règles de coupons du marchand.
- [ ] Évaluer le SEO technique, la vitesse, la conformité accessibilité WCAG, langues officielles et pages essentielles du site réel.
- [ ] Documenter si une intégration TAKATAK est nécessaire ; spécifier permissions tenant-scoped et consentement avant code.

## Procédure de reprise

Lire AGENTS.md, docs/AGENT_HANDOFF.md, puis chercher le **premier item faisable**, sans tenter d'inventer des accès. Pour les items bloqués, consigner le blocage et poursuivre les tâches de code indépendantes.

## Vérifications de non-régression déjà identifiées

- [ ] Confirmer que les programmes fidélité déjà présents restent intacts : [mielaissa_points], _miel_diamonds et /en-ca/games/ ; ne jamais créer ou copier des données clients pour ces vérifications.
- [ ] Investiguer, uniquement avec accès autorisé, les personnalisations historiques d'autres marques potentiellement présentes dans les pages Miel Aissa avant de toucher au contenu.
- [ ] Exécuter sur staging le contrôle intégré : wp --path=CHEMIN_WORDPRESS eval-file CHEMIN_REPO/scripts/wordpress-smoke.php ; consigner la sortie sans informations personnelles.


## Travaux de durcissement ajoutés et livrés

- [x] Préfixer les fonctions PHP pour limiter les risques de collision avec les personnalisations WordPress déjà présentes.
- [x] Tester l'affichage prudent quand WooCommerce est désactivé.
- [x] Vérifier l'état d'épuisement des coupons et leurs textes d'éligibilité FR/EN.
- [x] Protéger le transfert SSH par comparaison SHA256 avec rollback du plugin précédent lors d'une discordance.
- [x] Ajouter un test WordPress/WooCommerce réel, en lecture seule, exécutable avec WP-CLI après accès.


## Dernières tâches de code terminées

- [x] Identifier et corriger la défaillance CI introduite dans les stubs WordPress du test sans WooCommerce.
- [x] Valider le test sur PHP 7.4, 8.2, 8.3 et obtenir l'archive ZIP installable.
- [x] Ajouter .gitignore pour secrets WordPress et exports de données.


## Durcissement réalisé — session supplémentaire du 15 octobre 2026

- [x] Accepter les chemins de domaine de type `mielaissa.ca` en refusant les traversées de chemins.
- [x] Limiter le workflow privilégié au push main CI authentique du dépôt.
- [x] Vérifier le vrai nom de domaine WordPress par WP-CLI avant chaque transfert.
- [x] Ajouter contrôles de syntaxe shell et tests de validation de cible.
- [x] Ajouter surveillance GitHub Actions quotidienne de la disponibilité publique.
- [x] Corriger la requête catalogue pour filtrer la visibilité WooCommerce avant d'appliquer la limite.
- [x] Confirmer la CI de code et ses archives ZIP sur 4cbabffe, 831bfbf5, be6e596b.
- [ ] Vérifier la première exécution planifiée du workflow public-health et corriger une éventuelle anomalie.
- [ ] Toujours bloqué : confirmer WP_ROOT réel, l'accès, les sauvegardes et staging avant l'installation.


## Suite de durcissement exécutée

- [x] Attraper les erreurs WooCommerce de produits sans rendre publiques les erreurs internes.
- [x] Ignorer individuellement les coupons qui déclenchent une exception, sans retirer les autres coupons valides.
- [x] Ajouter tests d'erreur de requête et coupon et valider la CI 38791678148.
- [x] Revalider HEAD distant main juste avant publication pour refuser les anciennes révisions en attente.
- [ ] Vérifier la CI du dernier commit documentaire, puis reprendre la première tâche P0 requérant l'accès réel au site.


## Tâches réalisées lors de la reprise du 16 octobre 2026

- [x] Vérifier que la dernière CI du HEAD précédent est verte et confirmer que le déploiement distant est ignoré.
- [x] Éviter les exceptions non interceptées dans la recherche / statut des coupons et dans le getter de visibilité produit ; tests de régression.
- [x] Vérifier SHA256 de **tous** les fichiers d'extension après staging et après installation (et non uniquement le PHP principal).
- [x] Tester un transfert identique, un JS modifié et un fichier CSS manquant sans accès serveur.
- [x] Déclencher immédiatement le contrôle de santé du site public à chaque push main, tout en conservant le programme quotidien.
- [x] Vérifier l'exécution publique initiale 38848751393 (success) et deux autres contrôles sur push.
- [x] Ne pas laisser de grille vide si les objets WooCommerce individuels sont invalides ; affichage d'état vide explicite.
- [ ] **Blocage P0 réel :** confirmer et tester staging WordPress, backup restaurable, WP_ROOT, accès admin/SSH, puis déployer et vérifier la version activée.
