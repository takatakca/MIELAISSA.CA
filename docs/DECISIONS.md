## 29 décembre 2026 — Vérification de la version publique

Le contrôle de disponibilité HTML conserve son rôle. L’identité de la compilation exige deux lectures identiques du SHA complet de `main`, avec une réponse de santé intermédiaire sans redirection, non stockable et portant `revisionSource=build`.

Signé Codex 812db71c.

## 26 décembre 2026 — Révision de la boutique Node

Le SHA incorporé au paquet prime sur la variable d’exécution. Seul `revisionSource=build` identifie la révision renseignée à la compilation. Une valeur de secours `runtime` sert au diagnostic. Un avis de transfert en HTML ne prouve pas qu’une boutique fonctionne.

Signé par Codex, relais c8671fb1.

## Contrôle de périmètre — 2026-12-13 11:14 HNE

Ne pas assimiler `mwb-resto/miel-aissa` à `takatakca/MIELAISSA.CA`. La première cible retourne 404 pour dépôt, PR #1 et SHA `2a7a98a`; le compte connecté `takatakca` ne voit aucun dépôt du propriétaire `mwb-resto`. Le second dépôt est accessible mais sa PR #1 et ce SHA n'y existent pas. Aucune traduction ne doit être copiée ou modifiée dans le dépôt voisin sans résolution explicite de l'identité du dépôt cible. Google Drive reste désactivé par l'administrateur dans cette session. Aucun merge n'est effectué.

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

# Journal de décisions — MIELAISSA.CA

> **2026-11-05 — Reversible TAKATAK transfer notice:** Chosen approach is an independent opt-in WordPress MU-plugin and a standalone staging HTML, not replacing the WooCommerce root/theme or DNS. Homepage interception requires explicit `TAKATAK_MIELAISSA_NOTICE_HOME=true` after staging/backup verification. See [deployment procedure](TAKATAK_LEGACY_NOTICE.md).

## 2026-10-14 — Préserver la boutique existante

Situation : GitHub contenait un README minimal, tandis que mielaissa.ca disposait déjà d'un site WordPress/WooCommerce et de produits publics. Décision : créer une **extension additive**, sans réécrire le marchand, le panier, le thème, les comptes ni les prix.

## 2026-10-14 — Les vraies données restent dans WooCommerce

Le shortcode lit produits, catégories, tarifs et liens depuis WooCommerce à l'exécution. Les coupons ne sont présentés que si identifiables et compatibles avec les mécanismes annoncés. WooCommerce reste autorité pour eligibility, minimum de commande, limite par client, géographie et conversion de paiement.

## 2026-10-14 — Déploiement désactivé par défaut

Pas de SSH de production confirmé. Une archive CI est disponible pour installation contrôlée, mais le workflow distant est conditionnel à MIELAISSA_DEPLOY_ENABLED=true. Il ne touche pas aux autres dossiers WordPress.

## 2026-10-15 — Durcissement et reprise systématique

- Vérification coupons non publiés, expirés et dont la limite d'utilisation globale est atteinte.
- Affichage des produits réellement visibles et mention des produits épuisés.
- Tests PHP multi-version, JavaScript et ZIP.
- Workflow de publication attaché au HEAD de main ayant réussi CI ; conservation de l'ancien plugin en rollback et vérification checksum.
- Documentation AGENTS + cinq fichiers imposés afin de reprendre sans reproduire l'audit initial.

## 2026-10-15 — TAKATAK : pas de second registre de clients

L'écosystème GROUPE TAKATAK centralise les identités lorsque les intégrations sont approuvées. Aucun accès ou schéma tenant-scoped pour Miel Aissa n'est défini ici ; n'implémenter aucune synchronisation clients ni authentification spéculative. Définir le contrat avec permissions avant de coder l'intégration.

## Décisions encore ouvertes

Thème définitif, emplacement public des shortcodes, traduction complète de la boutique, normes de communication sur les promotions, hébergement réel, staging, sauvegarde, autorisation de mise en ligne, API TAKATAK et modalités de consentement.

## 2026-10-15 — Compatibilité des personnalisations existantes

Le site a historiquement utilisé [mielaissa_points], _miel_diamonds et /en-ca/games/ pour fidélité. Conserver ces contrats existants ; les fonctions de l'extension vitrine ont été préfixées de manière distinctive (mielaissa_storefront_*) pour éviter des collisions PHP. Aucun remplacement du système de fidélité n'est prévu.

## 2026-10-15 — Hébergement : pistes historiques, pas un chemin déduit

MochaHost/cPanel bolonca/s3650.can1.stableserver.net apparaissent dans l'historique de la boutique (octobre 2026). La racine WordPress, son emplacement actuel, les sauvegardes, les clés et l'autorisation de déploiement ne sont toujours pas confirmés : on ne déploie pas avec un chemin inventé.


## 2026-10-15 — Offres honnêtes et défaut de dépendance

Pour ne pas promettre une réduction générale, les textes de coupon précisent « commande admissible » et « première commande admissible » : WooCommerce reste décisionnaire des droits au paiement. Sans WooCommerce, le shortcode de catalogue affiche un message de panne, et la section offres n'affiche aucun code invérifiable. Les tests couvrent cet état.

## 2026-10-15 — Rollback après checksum

Si le transfert SSH provoque une différence SHA256, la version précédente de l'extension est réinstallée automatiquement si elle existe. Ce mécanisme ne remplace pas un backup intégral WordPress + SQL.


## 2026-10-15 — Sécuriser les chemins cPanel et l'identité du serveur

Les racines WordPress sous des dossiers de domaine peuvent contenir des points. On les autorise tout en interdisant la traversée des répertoires et on impose un préflight WP-CLI sur `home` pour éviter de publier par erreur chez un autre marchand du compte partagé.

## 2026-10-15 — Ne jamais assimiler santé HTTP à extension activée

Une vérification quotidienne GitHub Actions contrôle la disponibilité publique, mais ne remplace ni la preuve d'activation WordPress ni les tests du panier et des commandes.

## 2026-10-15 — Respecter la visibilité catalogue WooCommerce

`wc_get_products` est invoqué avec `visibility=catalog` avant `limit`, conformément aux paramètres pris en charge par WooCommerce. Le code continue de rejeter les produits qui ne sont pas visibles pour des raisons supplémentaires. La version de l'extension est portée à 0.2.3.


## 2026-10-15 — Résilience aux erreurs WooCommerce

Une erreur interne d'accès aux produits ne doit pas afficher de trace sensible ni tuer la page d'accueil : le shortcode renvoie une indisponibilité générique. Un coupon corrompu est ignoré sans empêcher l'affichage des autres offres. Les tests simulent ces exceptions.

## 2026-10-15 — Contrôler de nouveau la version juste avant SSH

Les vérifications du contexte GitHub workflow_run ne suffisent pas si un nouveau commit a été poussé pendant l'attente. Le script du workflow de déploiement interroge le HEAD distant main au moment de l'exécution et interrompt toute publication d'une version supplantée.


## 2026-10-16 — Contrôle exhaustif du ZIP au lieu d'une empreinte PHP isolée

Le déploiement considère tous les octets de l'extension (PHP, CSS, JS et autres fichiers futurs) dans un manifeste trié SHA256. Un fichier additionnel ou supprimé doit également modifier la preuve d'intégrité ; les copies suspectes sont rejetées avant la bascule. La vérification post-bascule conserve le retour arrière existant.

## 2026-10-16 — Résilience de la vitrine et disponibilité publique

Les erreurs de coupon et de produit sont isolées individuellement, sans jamais afficher de messages internes aux acheteurs. L'absence de cartes valides affiche un état vide plutôt qu'une grille blanche. La surveillance HTTP est indépendante de la version WordPress : son succès ne constitue ni une preuve de déploiement, ni un test de paiement.
