---
slug: series-06-humanoids-vs-real-robots
series: journalistic
date: 2026-12-15
lang: fr
---
# Pourquoi les humanoïdes vont chuter — Alors que de vrais robots de chantier passent déjà à l'échelle

*LA TRANSITION IA SUISSE — PARTIE 6 SUR 8 | ARC 2 : LA LIGNE DE FRONT PHYSIQUE*

**Les travailleurs manuels qui rient des vidéos d'humanoïdes qui trébuchent regardent les mauvaises machines. Des lois strictes sur les machines en 2027 et la physique élémentaire du pendule garderont les humanoïdes bipèdes en cage — tandis que des robots de chantier suisses ancrés au sol compriment déjà les équipes sur site.**

Avec des postes vacants dans les métiers qualifiés en hausse de 131 % sur une décennie, un volume de construction en expansion de 41 % et une étude Adecco/Université de Zurich de 2026 classant seulement 2 % des professions artisanales et techniques à haut risque immédiat d'automatisation ([Licorn](https://licorn.ch/en/article/ai-jobs-switzerland-roles-at-risk-roles-in-demand/)), il est facile pour un conducteur de pelle mécanique, un maçon ou un technicien de regarder des vidéos virales de robots bipèdes trébuchant en laboratoire et de balayer la robotique d'un revers de main.

Cette complaisance repose sur une erreur de catégorie. Pour des raisons juridiques et physiques implacables rarement expliquées dans les démos technologiques, **les humanoïdes bipèdes polyvalents ne déambuleront pas de sitôt sans protection dans les ateliers ou sur les chantiers suisses**. Pourtant, l'automatisation physique n'a pas besoin de deux jambes pour réorganiser le travail manuel. Des robots de chantier suisses et mondiaux spécialisés et statiquement stables contournent complètement le paradoxe de sécurité bipède et font déjà passer les chantiers de l'exécution manuelle en solo à la supervision multi-machines.

## Le mur réglementaire qui arrive le 20 janvier 2027

Le **20 janvier 2027**, le **Règlement européen sur les machines (UE) 2023/1230** devient obligatoirement applicable dans toute l'Union européenne sans période de grâce, remplaçant la directive Machines de 2006. Comme environ 50 % des exportations suisses de machines partent vers l'UE, la Suisse met en vigueur une révision totale équivalente de son **Ordonnance sur les machines (OMach, RS 819.14)** selon le même calendrier en vertu de l'accord de reconnaissance mutuelle UE–Suisse, la Suva assurant la surveillance statutaire du marché suisse ([SECO](https://www.seco.admin.ch/de/maschinen), [Douana.ch](https://douana.ch/eu-maschinenverordnung-eu-2023-1230-was-schweizer-maschinenexporteure-bis-januar-2027-wissen-muessen/)).

Pour la robotique pilotée par l'IA, le règlement (UE) 2023/1230 et l'OMach alignée établissent quatre contraintes juridiques strictes :

1. **Le logiciel comme composant de sécurité réglementé :** Un logiciel autonome remplissant une fonction de sécurité mis indépendamment sur le marché est désormais juridiquement classé comme composant de sécurité ([CFST](https://www.ekas.admin.ch/fileadmin/Dokumente/Tagungen/Arbeitstagung/2024/Referate/DE/AT13_Vock_d_2024_-_Maschinenverordnung_EU_20231230_Neue_Pflichten_fuer_Inverkehrbringer_von_Maschinen.pdf)).
2. **Évaluation obligatoire par un tiers pour l'IA auto-évolutive :** Les machines intégrant un apprentissage automatique à comportement auto-évolutif relèvent de l'annexe I, partie A (haut risque), exigeant une évaluation de conformité par un organisme notifié accrédité — tel que SCESp 0008 de la Suva ou les 43 organismes notifiés de l'UE désignés en décembre 2026. En parallèle, les obligations du règlement européen sur l'IA pour les composants de sécurité IA intégrés aux machines s'appliquent d'ici le 2 août 2028, en vertu de l'Omnibus numérique de juillet 2026.
3. **Redondance matérielle déterministe et cybersécurité :** Le droit de la sécurité interdit explicitement de s'appuyer sur des réseaux de neurones probabilistes comme unique couche de protection contre des dangers graves ; des circuits de sécurité matériels déterministes et des protections de cybersécurité sont obligatoires.
4. **Les intégrateurs système assument la responsabilité du fabricant :** Toute entreprise qui modifie substantiellement une machine existante — par exemple en montant un kit IA autonome sur une pelle standard — devient juridiquement le « fabricant » responsable de l'évaluation complète des risques et de la recertification.

Dans le même temps, les normes **ISO 10218-1:2025** et **ISO 10218-2:2025** ont formellement absorbé la spécification **ISO/TS 15066:2016**, mettant fin au raccourci marketing du « cobot intrinsèquement sûr » ([Synapticon](https://www.synapticon.com/motion-control-academy/iso-25785-1-sicherheitsnorm-humanoide-laufroboter)). Hors d'une enceinte verrouillée, un robot doit satisfaire au **suivi de vitesse et de séparation (SSM)** ou à la **limitation de puissance et de force (PFL)** validés par rapport à 29 seuils biomécaniques corporels : le contact avec le **visage (65 N, 0,11 J)** ou le **crâne/front (130 N, 0,23 J)** est **purement et simplement interdit**, tandis que l'énergie d'impact transitoire sur le thorax est plafonnée à **1,6 J** (280 N) et sur le dos/les épaules à **2,5 J** (420 N).

## Le paradoxe du pendule inversé : pourquoi le Safe Torque Off échoue sur les humanoïdes

Appliquer ces règles à un humanoïde bipède de 70 kg et 1,75 m révèle une contradiction d'ingénierie fondamentale. Depuis des décennies, le socle de la sécurité des entraînements industriels selon la norme CEI 61800-5-2 est le **Safe Torque Off (STO)** : un circuit câblé à double canal (SIL 3 / PL e) qui coupe instantanément le courant générateur de couple aux moteurs. Sur un bras robotique boulonné ou un AMR à roues, couper le couple réalise un arrêt sûr de catégorie 0.

Un humanoïde bipède, toutefois, est un **pendule inversé** — statiquement instable sans contrôle actif continu de l'équilibre. **Déclencher le Safe Torque Off sur un humanoïde debout provoque le relâchement de ses articulations, envoyant 70 kilogrammes de métal, d'actionneurs et de batteries lithium-ion s'écraser de manière imprévisible sur le sol.** L'arrêt d'urgence matériel classique *crée* le danger d'impact qu'il est censé éliminer.

**Figure 6.1 — Robot fixe conventionnel contre robot humanoïde bipède sous Safe Torque Off**

![Figure 6.1](../assets/en/fig-6-1.png)

La mécanique classique élémentaire quantifie pourquoi la chute d'un humanoïde non freiné pulvérise les seuils de sécurité collaborative. En modélisant un humanoïde représentatif (masse m = 70 kg, hauteur H = 1,75 m, centre de masse h\_CoM = 0,95 m) comme un pendule inversé rigide basculant depuis la verticale :

* **Énergie potentielle de chute complète :** `E_pot = m · g · h_CoM = 70 kg × 9,81 m/s² × 0,95 m = 652,4 J` (**408×** la limite thoracique ISO de 1,6 J).
* **Basculement partiel à 60° (heurtant un collègue debout) :** Convertit la moitié de cette énergie potentielle en énergie cinétique : `E_kin(60°) = m · g · h_CoM · (1 − cos 60°) = 326,2 J` (**204×** la limite thoracique et **1 418×** le seuil crânien de 0,23 J).
* **Vitesses d'impact de tige rigide :** Avec `ω = √(3g / 2H · (1 − cos 60°)) = 4,10 rad/s`, la tête du robot frappe à **7,18 m/s (25,8 km/h)** et son épaule à **5,95 m/s (21,4 km/h)**.

**Figure 6.2 — Un humanoïde de 70 kg qui chute libère des centaines de fois plus d'énergie que ne le permettent les limites de sécurité collaborative**

![Figure 6.2](../assets/en/fig-6-2.png)

Pour combler cette lacune, les comités rédigent la norme **ISO 25785-1** pour les robots mobiles dynamiquement stables (stade de projet de travail, publication visée fin 2027/début 2028). Satisfaire à ces règles impose de lourds compromis : remplacer les arrêts de catégorie 0 par des **accroupissements guidés de catégorie 1** ou des **maintiens de posture de catégorie 2**, des articulations à double codeur, des freins de maintien à sécurité intégrée **Safe Brake Control (SBC)**, une détection 3D des personnes certifiée sécurité (car les scrutateurs laser 2D au sol manquent un torse supérieur qui tombe), des protocoles d'emballement thermique pour batteries échangeables à chaud et des zones de chute dynamiques « respirantes » (d\_fall). D'ici là, les humanoïdes resteront derrière des grilles ou dans des pilotes strictement ségrégués.

## De vrais robots de chantier passent déjà à l'échelle

Voici l'angle mort des métiers physiques : **l'automatisation de la construction et de l'industrie n'attend pas l'ISO 25785-1.** Les pelles sur chenilles, foreuses sur roues, portiques d'assemblage bois et flèches montées sur camion sont *statiquement stables*. Lorsqu'un arrêt d'urgence coupe la pression hydraulique ou le couple moteur, ils restent fermement plantés au sol — conformes au droit des machines actuel tandis que la Suisse se trouve à l'épicentre mondial de leur déploiement.

| Système commercial | Origine / Siège | Facteur de forme et capacité centrale | Traction terrain et performances rapportées (2025–2026) | Impact sur les métiers et ratios d'équipe |
| :---- | :---- | :---- | :---- | :---- |
| [**Gravis Robotics (*Gravis Rack*)**](https://ethz.ch/en/news-and-events/eth-news/news/2026/08/200-million-for-autonomous-excavators.html) | **Suisse** (spin-off ETH Zurich) | Kit IA/capteurs en rétrofit transformant des pelles standard en engins copilotes, télécommandés ou autonomes | A levé **200 M\$ en Série A** (août 2026, valorisation 1 mia \$) ; actif dans **7 pays** avec **Holcim**, **Kibag (CH)**, **Taylor Woodrow** et **Flannery** ; le fournisseur revendique jusqu'à **+30 % de débit** | Objectif explicite à long terme : **un opérateur supervisant simultanément plusieurs pelles largement autonomes** |
| [**Hilti Jaibot**](https://www.hilti.ch/content/landing-page/local/jaibot-semi-automated-drilling-robot) | **Liechtenstein / Suisse** | Robot de forage au plafond semi-autonome sur chenilles connecté au BIM | Déployé commercialement pour le perçage d'ancrages CVC/électricité directement depuis des plans BIM AutoCAD/Revit ; un guide sectoriel estime un forage **2x plus rapide** | Déplace la valeur du perçage manuel au plafond vers la préparation BIM-chantier et la calibration à la station totale |
| **ETH NCCR Digital Fabrication / Erne AG Holzbau** | **Suisse** (ETH / Dübendorf) | Cellules multi-robots suspendues de préfabrication bois | Préfabriqué 487 poutres en bois uniques pour DFAB HOUSE au NEST Dübendorf ; supprime les plaques de renfort en acier | Déplace la charpenterie complexe de la découpe sur chantier vers la préfabrication automatisée en usine + boulonnage manuel |
| **Built Robotics (*RPD 35*)** | **États-Unis** (déploiement mondial) | Sonnette autonome Caterpillar 335 de 35 tonnes avec système de sécurité à 8 couches et Starlink | Déployé sur un parc solaire australien de ~250 MW (2025) ; l'entreprise déclare des fondations réalisées **jusqu'à 5x plus vite** avec une équipe de 2 personnes ; accord de formation avec le **syndicat IUOE** | Remplace les équipes manuelles éreintantes de battage de pieux par de plus petites équipes d'« opérateurs d'équipements robotiques » |
| **FBR Hadrian X** | **Australie** | Flèche télescopique de 32 m montée sur camion avec technologie de stabilisation dynamique | Jusqu'à 360 blocs/h théoriques (200+ blocs/h sur chantier avec des blocs 5x plus grands) ; **équipe de 2 personnes** (opérateur + chariot télescopique) | Comprime l'érection des murs structurels de plusieurs semaines à quelques jours sur les constructions standardisées |
| **SAM100 & ABB Rebar Tying** | **US / CH-SE (ABB)** | Lève-briques semi-automatisé et robots automatisés de ligaturage/cintrage d'armatures | Un guide sectoriel situe le SAM100 à ~500k \$ aux côtés de finisseurs humains, et estime que le ligaturage robotisé est 2–3x plus rapide tout en éliminant les flexions répétitives | Augmente les finisseurs qualifiés tout en réduisant les heures de travail manuel répétitif |

Pour garder des attentes réalistes, la robotique de terrain reste encore en retrait de l'habileté humaine dans les cas limites non structurés : une évaluation technique ETH/Gravis de 2025 sur l'excavation autonome de blocs rocheux a enregistré un **taux de réussite de 70 % contre 83 % pour les opérateurs humains**, tombant à **50 % contre 80 %** pour de petits rochers encastrés dans un sol dur. Les rénovations urbaines exiguës et les réparations complexes dépendent toujours de l'improvisation humaine.

**Figure 6.3 — Compression des ratios d'équipe sur chantier : la robotique statiquement stable passe à l'échelle dès aujourd'hui**

![Figure 6.3](../assets/en/fig-6-3.png)

Pourtant, la direction commerciale est sans équivoque. Un guide sectoriel estime à 1 900 le nombre de robots de construction déployés dans le monde (+33 % sur un an) sur un marché de 5,2 milliards de dollars, tandis que le *Rapport IA 2026 de jobs.ch* a mesuré un bond de **+186 % des offres d'emploi liées à l'IA dans la construction, l'architecture et l'ingénierie en Suisse. Songez à l'argumentaire même de Hilti pour le Jaibot : il « ne nécessite aucune connaissance spécialisée de l'opérateur » tout en exécutant des plans de perçage BIM avec une précision millimétrique.** Lorsque le terrassement de routine, le perçage au plafond et le ligaturage d'armatures passent sur des engins semi-autonomes, les entrepreneurs ne supprimeront pas les métiers qualifiés — ils **comprimeront les ratios d'équipe** (un contremaître à l'aise avec le numérique supervisant trois machines plutôt que trois opérateurs isolés) et concentreront la croissance salariale sur les travailleurs qui maîtrisent les flux BIM, la calibration des capteurs et la supervision de flottes robotiques.

## Vérification des faits et liens rapides

| Sujet | Source primaire (lien cliquable) | Faits clés vérifiés |
| :---- | :---- | :---- |
| **Loi sur les machines du 20 janv. 2027** | [OMach SECO](https://www.seco.admin.ch/de/maschinen), [Douana.ch UE 2023/1230](https://douana.ch/eu-maschinenverordnung-eu-2023-1230-was-schweizer-maschinenexporteure-bis-januar-2027-wissen-muessen/), [PDF CFST](https://www.ekas.admin.ch/fileadmin/Dokumente/Tagungen/Arbeitstagung/2024/Referate/DE/AT13_Vock_d_2024_-_Maschinenverordnung_EU_20231230_Neue_Pflichten_fuer_Inverkehrbringer_von_Maschinen.pdf) | Obligatoire le 20 janv. 2027 ; contrôles tiers par organisme notifié pour l'IA auto-évolutive ; les intégrateurs en rétrofit assument la responsabilité OEM. |
| **Sécurité humanoïde et ISO 25785-1** | [Synapticon ISO 25785-1](https://www.synapticon.com/motion-control-academy/iso-25785-1-sicherheitsnorm-humanoide-laufroboter) | Le STO provoque une chute complète de 652,4 J (408x limite thorax) / basculement 60° de 326,2 J (1 418x limite crâne) ; ISO 25785-1 visée fin 2027/début 2028. |
| **Robotique de chantier suisse et mondiale** | [ETH/Gravis Robotics (200 M\$)](https://ethz.ch/en/news-and-events/eth-news/news/2026/08/200-million-for-autonomous-excavators.html), [Hilti Jaibot](https://www.hilti.ch/content/landing-page/local/jaibot-semi-automated-drilling-robot), [Rapport IA jobs.ch](https://www.jobs.ch/de/job-coach/ki-report-2026/) | Gravis actif dans 7 pays (Holcim, Kibag) ; Jaibot 2x plus rapide au plafond ; +186 % d'annonces IA dans la construction/ingénierie suisse. |

**Précédemment dans la Partie 5 :** *L'IA qui sauve des dos, pas seulement des budgets.* **À suivre dans la Partie 7 :** *Le vrai prix — Transformer l'IA en temps, en soins et en richesse partagée.*
