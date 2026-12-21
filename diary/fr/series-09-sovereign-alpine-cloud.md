---
slug: series-09-sovereign-alpine-cloud
series: journalistic
date: 2026-12-16
lang: fr
---
# Le Cloud Alpin Souverain — Que se passe-t-il si la Suisse impose sa propre IA ?

*LA TRANSITION IA SUISSE — PARTIE 9 (BONUS) | ARC 1 : SOUVERAINETÉ ET INFRASTRUCTURE*

**Les secousses géopolitiques ont transformé la « souveraineté numérique » d'un mot à la mode de conférence en un réflexe de sécurité nationale — mais imposer une IA et des centres de données exclusivement suisses se heurte de front à quatre goulots d'étranglement durs : silicium étranger, réseaux électriques hivernaux, concentration du cloud et un réel (bien que décroissant) écart de performance des modèles.**

Pendant trente ans, la Suisse a pu se permettre de traiter l'informatique en nuage comme des conteneurs maritimes : acheter la capacité mondiale la moins chère, la brancher et se concentrer sur la pharma à haute valeur ajoutée, la banque et l'ingénierie de précision. L'instabilité géopolitique de ces dernières années a discrètement mis cette hypothèse à la retraite. Lorsque des services publics critiques, des hôpitaux, des réseaux électriques et des banques tournent sur des modèles hébergés par des hyperscalers étrangers soumis à des lois extraterritoriales comme le CLOUD Act américain, la souveraineté cesse d'être un débat juridique abstrait pour ressembler à un interrupteur d'arrêt opérationnel.

La Suisse ne part pas de zéro. Grâce au Centre suisse de calcul scientifique (CSCS), à l'ETH Zurich et à l'EPFL, le pays exploite déjà le supercalculateur **Alps** (10 752 GPU) et a publié **Apertus** — un modèle de langage multilingue entièrement à poids ouverts et données ouvertes dont la mise à jour **Apertus 1.5** (8B et 70B paramètres, multimodal, fenêtre de contexte de 262 000 jetons) a été lancée en juillet 2026 ([ETH Zurich](https://ethz.ch/en/news-and-events/eth-news/news/2026/09/beyond-the-supercomputer.html), [Evoya IA](https://evoya.ai/en/apertus/)). Pourtant, imposer une IA souveraine et des centres de données nationaux *obligatoires* à travers l'économie suisse met à nu quatre lacunes structurelles distinctes.

## Quatre couches, quatre goulots d'étranglement

La véritable souveraineté IA n'est pas un simple interrupteur ; c'est une pile à quatre couches — et l'emprise de la Suisse se relâche spectaculairement à mesure que l'on descend du logiciel vers la physique.

| Couche de la pile souveraine | Où se situe la Suisse (fin 2026) | L'écart dur / goulot d'étranglement | Verdict de souveraineté |
| :---- | :---- | :---- | :---- |
| **1. Silicium et puces** | Zéro fabrication nationale de GPU de pointe ; Alps tourne sur des superpuces NVIDIA Grace Hopper ([ETH Zurich](https://ethz.ch/en/news-and-events/eth-news/news/2026/09/beyond-the-supercomputer.html)). | Dépendance d'importation à 100 % envers la conception de puces américaine (NVIDIA) et la fabrication taïwanaise (TSMC). Les contrôles à l'exportation ou chocs de chaîne d'approvisionnement restent un point d'étranglement total. | **Inatteignable seul.** Doit être géré par constitution de stocks, architectures ouvertes et chaînes d'approvisionnement alliées. |
| **2. Énergie et réseau** | Les centres de données ont utilisé 2,1 TWh en 2024 (3,6 % de l'électricité nationale), projetés à 2,5–3,5 TWh d'ici 2030 et jusqu'à 7,0 TWh (~10 %) d'ici 2050 ([OFEN](https://www.admin.ch/de/newnsb/GV-_d7OgIlqjfQDGZqbkN), [Deloitte/AES, nov. 2026](https://www.deloitte.com/ch/en/about/press-room/studie-zu-rechenzentren-zeigt-der-eigentliche-engpass-liegt-im-netz.html)). | **Le réseau, pas la puissance annuelle totale.** 86 % des services industriels suisses citent les délais de raccordement aux sous-stations locales comme risque n° 1 ; la charge de base IA 24/7 entre en collision avec les déficits électriques hivernaux. | **Gérable uniquement avec une réforme du réseau** et un accord sur l'électricité avec l'UE pour l'équilibrage hivernal. |
| **3. Cloud et calcul** | Les fournisseurs nationaux (Swisscom, Infomaniak, Exoscale) offrent une pleine juridiction suisse ; AWS, Microsoft et Google exploitent des régions Zurich/Genève. | Les hyperscalers US détiennent ~70 % du marché cloud européen contre ~15 % pour les fournisseurs européens ([Synergy Research](https://www.srgresearch.com/articles/european-cloud-providers-local-market-share-now-holds-steady-at-15)). Les régions suisses locales des clouds US restent soumises à la juridiction du CLOUD Act ([Arcmedia, oct. 2026](https://www.arcmedia.ch/en/blog/data-sovereignty-swiss-ecommerce)). | **La résidence n'est pas la souveraineté.** Mettre à l'échelle un IaaS/PaaS national exige des années de Capex et de talents. |
| **4. Modèles et données** | Apertus 1.5 (8B/70B) est sous licence Apache 2.0, entièrement auditable, respecte les opt-out de données et supporte 1 000+ langues ([Apertus](https://apertus-ai.org/)). | Les modèles commerciaux de pointe (GPT, Claude, Gemini) mènent encore sur le raisonnement complexe, le codage agentique et la synthèse. | **Viable pour les tâches régulées/publiques ;** un handicap s'il est imposé pour la R&D de pointe. |

![Figure 9.1](../assets/en/fig-9-1.png)

*(Voir **Figure 9.1** ci-dessus : La pile d'IA souveraine — Où se situe la Suisse fin 2026.)*

## La question de la performance : à quoi renonce-t-on réellement ?

Les détracteurs de l'IA souveraine caricaturent souvent les modèles ouverts locaux comme des jouets inutilisables ; les partisans prétendent qu'il n'y a aucun compromis. Les données suisses de production de fin 2026 montrent une réalité bien plus nuancée.

Lorsque le chatbot du secteur public zurichois **ZüriCityGPT** a mené un test en production face-à-face en août 2026 comparant **Apertus 1.5 (70B)** au modèle commercial léger d'OpenAI **GPT-5.6 Luna** ([Liip, août 2026](https://www.liip.ch/en/blog/apertus-1-5-first-impressions-from-using-switzerland-s-updated-ai-model)), les résultats se sont scindés net par le milieu :

* **L'adéquation quotidienne est presque résolue :** Sur des requêtes municipales réelles appariées, Apertus 1.5 a obtenu un **taux de correspondance de 96 %** (contre **100 %** pour GPT-5.6 Luna), avec un écart de qualité moyen de seulement **0,16 point** (4,92 contre 5,08).
* **La précision, la fidélité et les tâches de pointe restent en retrait :** Sur la *fidélité* (s'en tenir strictement aux documents sources récupérés sans dérive ni refus inutiles), Apertus 1.5 a obtenu **0,59 contre 0,83**. Et face aux modèles commerciaux de pointe sur l'ingénierie logicielle complexe, le raisonnement à long horizon ou la synthèse biomédicale, un modèle ouvert 70B entraîné sur des corpus strictement conformes à l'opt-out garde une génération de retard ([Evoya IA](https://evoya.ai/en/apertus/)).
* **La pénalité opérationnelle cachée :** Imposer des clouds exclusivement souverains sacrifie également les écosystèmes mondiaux matures pour développeurs des hyperscalers — des centaines de services IA gérés, des réseaux périphériques à latence ultra-faible et des puces personnalisées spécialisées (comme les TPU) que les clouds locaux suisses ne peuvent reproduire du jour au lendemain.

## Le verdict stratégique : souveraineté sélective, pas autarcie numérique

Tant l'[étude Deloitte/AES](https://www.deloitte.com/ch/en/about/press-room/studie-zu-rechenzentren-zeigt-der-eigentliche-engpass-liegt-im-netz.html) de novembre 2026 que le [plan EuroStack](https://www.bertelsmann-stiftung.de/fileadmin/files/user_upload/EuroStack__2025_final__1_.pdf) parviennent à la même conclusion pragmatique : **la souveraineté numérique ne signifie pas l'autarcie**. Forcer les chercheurs pharmaceutiques suisses, les fabricants exportateurs ou les start-ups à abandonner les modèles mondiaux de pointe couperait les jambes précisément aux gains de productivité dont la Suisse a besoin pour compenser son déficit démographique de 148 000 travailleurs.

À la place, l'architecture suisse viable est la **souveraineté à plusieurs niveaux** : imposer une IA souveraine entièrement auditable et hébergée en Suisse (comme Apertus sur l'infrastructure CSCS/Swisscom/Infomaniak) pour *les charges de travail critiques de l'État, de la défense, de la justice, de la santé et de la finance régulée*, tout en laissant le reste du secteur privé utiliser des modèles mondiaux sous des règles strictes de portabilité, de chiffrement et de clauses de sortie. La souveraineté, c'est avoir un parachute qui fonctionne — pas refuser de voler.

## Vérification des faits et liens rapides

| Sujet | Source primaire (lien cliquable) | Faits clés vérifiés |
| :---- | :---- | :---- |
| Supercalculateur Alps et CSCS | [ETH Zurich (sept. 2026)](https://ethz.ch/en/news-and-events/eth-news/news/2026/09/beyond-the-supercomputer.html) | Alps tourne sur des superpuces NVIDIA Grace Hopper (10 752 GPU) ; héberge l'inférence Apertus 1.5 pour les chercheurs depuis juillet 2026. |
| Spécifications et performance Apertus 1.5 | [Apertus](https://apertus-ai.org/), [Evoya IA](https://evoya.ai/en/apertus/), [Benchmark Liip (août 2026)](https://www.liip.ch/en/blog/apertus-1-5-first-impressions-from-using-switzerland-s-updated-ai-model) | 8B & 70B Apache 2.0 ; contexte 262k ; test ZüriCityGPT : 96 % vs 100 % taux de correspondance, 0,59 vs 0,83 fidélité face à GPT-5.6 Luna. |
| Centres de données et réseau suisses | [OFEN (mai 2026)](https://www.admin.ch/de/newnsb/GV-_d7OgIlqjfQDGZqbkN), [Deloitte / AES (nov. 2026)](https://www.deloitte.com/ch/en/about/press-room/studie-zu-rechenzentren-zeigt-der-eigentliche-engpass-liegt-im-netz.html) | 2,1 TWh (3,6 %) en 2024 ; 2,5–3,5 TWh d'ici 2030, jusqu'à 7,0 TWh (~10 %) d'ici 2050 ; 86 % des services industriels citent les délais réseau comme risque majeur. |
| Part de cloud et CLOUD Act US | [Synergy Research](https://www.srgresearch.com/articles/european-cloud-providers-local-market-share-now-holds-steady-at-15), [Arcmedia (oct. 2026)](https://www.arcmedia.ch/en/blog/data-sovereignty-swiss-ecommerce) | Les hyperscalers US détiennent ~70 % du marché cloud européen contre ~15 % pour les acteurs européens ; les régions US locales restent sous portée du CLOUD Act. |
