---
slug: entry-07-sovereignty-and-launch
series: build-diary
date: 2026-12-20
lang: fr
---

# Souveraineté, vérifications de cohérence et lancement du Helvetic Pact Simulator

## Souveraineté, vérifications de cohérence et lancement de la construction

Reprise à frais aujourd'hui pour terminer la configuration des comptes gratuits et lancer la construction proprement dite dans Google Antigravity.

Avant de commencer, je me suis arrêté sur une question de principe : puisque la souveraineté numérique suisse fait partie de toute cette conversation, ne devrais-je pas construire le simulateur avec **Apertus 1.5** (le modèle d'IA ouvert suisse) au lieu d'un outil américain comme Antigravity ou Claude ? D'un point de vue pratique, la réponse était non — Apertus n'est pas encore capable de construire et de tester visuellement de manière autonome une application web complexe à plusieurs pages. Plus important encore, utiliser un outil américain pour bâtir un simulateur 100 % open source qui n'exécute **zéro IA une fois en ligne** — uniquement des mathématiques transparentes et auditables pouvant être déplacées vers un hébergeur suisse à tout moment — prouve précisément le principe d'une *souveraineté sélective, et non d'une autarcie numérique*. J'ai gardé Antigravity parce qu'il peut ouvrir l'application dans un navigateur réel et vérifier visuellement les graphiques lui-même.

J'ai également décidé de *ne pas* donner à Antigravity accès à l'ensemble de ma série brute de brouillons dans Google Drive. Lui injecter des dizaines de milliers de mots de récit risquait simplement de ressusciter d'anciens chiffres de 2026, d'alourdir l'écran de texte et de brûler des jetons supplémentaires. À la place, nous avons extrait uniquement les liens vers les sources officielles vérifiées dans un fichier de référence propre (`verified-sources.md`) afin que le simulateur reste visuel, léger et strictement sourcé.

Avant de coller nos deux prompts de configuration dans Antigravity, nous les avons audités et avons repéré quelques accrocs sournois — des règles manquantes pour l'italien et le romanche, un espace réservé LinkedIn non rempli, un décalage entre 4 et 5 onglets, et un formatage cassé issu de Google Docs qui aurait poussé Antigravity à ignorer silencieusement nos règles d'exactitude des données.

Une fois la phase de planification lancée, Antigravity est revenu avec quatre questions de conception pointues, et nous avons verrouillé les choix qui rendent le simulateur à la fois crédible et facile à utiliser :

* **Mathématiques fiables, pertinence personnelle :** Garder les grands graphiques nationaux des flux financiers strictement ancrés aux totaux fédéraux suisses vérifiés (afin que chaque franc s'équilibre proprement), tout en exécutant de vrais calculs individuels étape par étape pour les calculateurs personnels de retraite et de soins infirmiers.
* **Leviers politiques intuitifs :** Permettre aux visiteurs d'activer ou de désactiver des lois, de décaler les années d'entrée en vigueur et d'ajuster des taux clairs (comme des points de TVA ou le % d'exécution d'une réforme) sans les enfouir dans des fenêtres complexes d'édition fiscale.
* **Les graphiques d'abord, zéro encombrement :** Placer le diagramme principal des flux financiers suisses en pleine largeur tout en haut de l'écran afin que les étiquettes allemandes et françaises ne soient jamais compressées, avec les principaux curseurs juste en dessous.
* **Prêt pour les utilisateurs avancés sans ralentir les citoyens :** Garder les outils lourds d'export de données rangés jusqu'à ce que quelqu'un clique réellement dessus, afin que le site principal reste rapide pour les visiteurs quotidiens tout en offrant aux journalistes et chercheurs un accès direct à la base de données.

Antigravity a maintenant rédigé son plan de construction complet. Je clos ce chapitre ici et j'ouvre une nouvelle conversation pour relire le plan et lancer la construction.

## Lancement du Helvetic Pact Simulator

Le Helvetic Pact Simulator est passé d'un plan d'implémentation à une application web open source en ligne, auditée et accessible à l'adresse [https://helvetic-pact.ch](https://helvetic-pact.ch).

* **Architecture et construction :** Relecture du plan d'implémentation d'Antigravity et verrouillage de cinq garde-fous centraux (synchronisation à source unique de vérité Onglet 1 <-> Onglet 4, écrêtage non négatif du Sankey, SQL Neon idempotent, étiquetage clair du déficit et DuckDB-WASM compatible Cloudflare). Construction des quatre jalons : le moteur de simulation hybride en TypeScript, cinq tableaux d'ancrage Sankey réconciliés 2025–2035, la localisation en 5 langues (EN, FR, DE, IT, RM) et 45 sources vérifiées.
* **Finition de l'interface et des graphiques :** Deux passes de revue visuelle pour resserrer la mise en page bureau afin que le Sankey à 3 colonnes tienne proprement au-dessus de la ligne de flottaison en 1280×800, correction du pont en cascade de l'Onglet 4 pour que les vagues politiques s'additionnent de manière cumulative de -25,1 à 0,0 mia CHF, et élimination des coupures d'étiquettes sur le Sankey et la carte mentale des sources de l'Onglet 5.
* **Déploiement et domaine :** Dépôt public poussé sur GitHub (code MIT / données CC BY 4.0), déploiement sur Cloudflare Pages et connexion du nouveau domaine helvetic-pact.ch depuis Infomaniak en désactivant DNSSEC et en pointant les serveurs de noms vers Cloudflare pour le HTTPS automatique.
* **Base de données et sécurité :** Mise en place d'une base de données Neon PostgreSQL (eu-central-1), synchronisation du schéma, des données initiales et des vues BI (`v_bi_annual_flows`, `v_bi_kpis`) pour de futures connexions d'outils BI, et audit de l'historique Git confirmant que zéro mot de passe, fichier `.env` ou donnée personnelle n'avait été exposé.
* **Protocole QA complet et 100 % de réussite :** Création d'un skill Antigravity réutilisable `full-qa-audit` pour tester la crédibilité publique du simulateur. La première exécution a détecté quatre vrais problèmes — un bug de formatage monétaire `-0`, un lien source HSLU cassé (404), des balises Open Graph de partage manquantes et des chaînes anglaises codées en dur dans les graphiques et l'Onglet 4. Tous quatre corrigés, ré-exécution de l'audit complet en 6 phases jusqu'à **100 % de réussite** (20/20 tests Vitest, 45/45 liens actifs, 0 erreur console, 0 débordement sur ordinateur/mobile), mise en ligne du build final et mise à jour du lien HSLU dans Neon.
