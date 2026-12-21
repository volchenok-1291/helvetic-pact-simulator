import type { SupportedLang } from '../i18n';
import type { DiaryContentBlock } from './diaryMarkdown';

export type DiarySeries = 'build-diary' | 'journalistic';

export interface DiaryEntryMeta {
  slug: string;
  series: DiarySeries;
  publishedAt: string;
  readingTimeMin: number;
  entryNumber?: number;
  availableLangs?: SupportedLang[];
  sourceIds?: string[];
  videoUrl?: string;
  videoPoster?: string;
  title: Record<SupportedLang, string>;
  summary: Record<SupportedLang, string>;
  tags: string[];
}

export interface DiaryArticleSection {
  heading: string;
  paragraphs: string[];
  blocks?: DiaryContentBlock[];
}

export interface DiaryArticleBody {
  kicker?: string;
  lead: string;
  sections: DiaryArticleSection[];
}

export type DiaryArticleModule = {
  default: Partial<Record<SupportedLang, DiaryArticleBody>>;
};

export const DIARY_ENTRIES: DiaryEntryMeta[] = [
  {
    slug: 'v1-architecture-open-civic-modeling',
    series: 'build-diary',
    publishedAt: '2026-12-19',
    readingTimeMin: 6,
    entryNumber: 1,
    availableLangs: ['en', 'fr', 'de', 'it', 'rm'],
    sourceIds: ['bsv-contrib', 'efv-budget-2027', 'scenario-pact2'],
    title: {
      en: 'Entry #1 — Pure-TypeScript Civic Modeling & Lazy BI Exports',
      fr: 'Entrée #1 — Modélisation civique en TypeScript pur et exports BI paresseux',
      de: 'Eintrag #1 — Reine TypeScript-Modellierung & Lazy BI-Exporte',
      it: 'Voce #1 — Modellazione civica in TypeScript puro ed esportazioni BI lazy',
      rm: 'Endataziun #1 — Modellaziun civica en TypeScript pur & exports BI',
    },
    summary: {
      en: 'How we decoupled the 2025–2035 Swiss social protection Sankey engine from React, kept DuckDB-WASM isolated in a Web Worker, and enabled serverless URL sharing.',
      fr: 'Comment nous avons découplé le moteur Sankey 2025–2035 de React, isolé DuckDB-WASM dans un Web Worker et permis le partage par URL sans serveur.',
      de: 'Wie wir die 2025–2035-Sankey-Engine von React entkoppelt, DuckDB-WASM in einem Web Worker isoliert und serverloses URL-Sharing ermöglicht haben.',
      it: 'Come abbiamo disaccoppiato il motore Sankey 2025–2035 da React, isolato DuckDB-WASM in un Web Worker e abilitato la condivisione URL senza server.',
      rm: 'Co nus avain separà il motor Sankey 2025–2035 da React, isolà DuckDB-WASM en in Web Worker ed activà la cundivisiun da links senza server.',
    },
    tags: ['architecture', 'echarts', 'bi-exports'],
  },
  {
    slug: 'data-lineage-five-language-qa',
    series: 'build-diary',
    publishedAt: '2026-12-19',
    readingTimeMin: 5,
    entryNumber: 2,
    availableLangs: ['en', 'fr', 'de', 'it', 'rm'],
    sourceIds: ['bfs-sake-2026', 'bsv-contrib', 'oak-bv-2026', 'obsan-05-26'],
    title: {
      en: 'Entry #2 — Official Swiss Data Lineage & 5-Language QA Discipline',
      fr: 'Entrée #2 — Traçabilité des données suisses et discipline QA en 5 langues',
      de: 'Eintrag #2 — Offizielle Schweizer Datenherkunft & 5-Sprachen-QA',
      it: 'Voce #2 — Tracciabilità dei dati svizzeri e disciplina QA in 5 lingue',
      rm: 'Endataziun #2 — Derivanza da las datas svizras & QA en 5 linguas',
    },
    summary: {
      en: 'Verifying every BSV, BFS, BAG, and OAK BV citation, enforcing FR/IT acronym precision, and testing mathematical invariants across all five national and working languages.',
      fr: 'Vérification de chaque citation OFAS, OFS, OFSP et CHS PP, rigueur terminologique FR/IT (AI vs IA) et tests d’invariants mathématiques en cinq langues.',
      de: 'Prüfung jeder BSV-, BFS-, BAG- und OAK-BV-Quelle, konsistente Schweizer Fachterminologie und mathematische Invarianten über alle fünf Sprachen.',
      it: 'Verifica di ogni citazione UFAS, UST, UFSP e CAV PP, precisione terminologica (AI vs IA) e test di invarianti matematici in cinque lingue.',
      rm: 'Verificaziun da mintga funtauna UFAS, UST, UFSP e CAV PP, terminologia precisa ed invariants matematics en tschintg linguas.',
    },
    tags: ['data-lineage', 'i18n', 'qa'],
  },
  {
    slug: 'entry-01-shrinking-tax-base',
    series: 'build-diary',
    publishedAt: '2026-12-14',
    readingTimeMin: 8,
    entryNumber: 3,
    availableLangs: ['en', 'fr', 'de', 'it'],
    sourceIds: ['kof-uzh-2026', 'bsv-ahv-2030', 'ch-vote-nov2026', 'obsan-05-26', 'suva-uvg-2026', 'seco-maschv', 'sbfi-subsidies'],
    title: {
      en: 'Build Log (Dec 14) — The Shrinking Tax Base, the Swiss Math, and Why Nobody Is Safe on the Sidelines',
      fr: 'Journal (14 déc.) — Rétrécissement de l’assiette fiscale, calculs suisses et front physique',
      de: 'Bautagebuch (14. Dez.) — Schrumpfende Steuerbasis, Schweizer Zahlen und die physische Front',
      it: 'Diario (14 dic.) — Base imponibile in calo, conti svizzeri e fronte fisico',
      rm: 'Diari (14 dec.) — Basa fiscala pli pitschna, quints svizzers e la fronta fisica',
    },
    summary: {
      en: 'First deep dive into the CHF 25.1 Bn fiscal hole, BVG outflows, Suva ex-ante safety co-financing, Obsan nursing reality, and static vs. bipedal jobsite robotics.',
      fr: 'Première plongée dans le déficit structurel de 25,1 Mia CHF, les sorties LPP, le cofinancement Suva, la réalité infirmière Obsan et la robotique de chantier.',
      de: 'Erste Tiefenanalyse der 25,1 Mrd. CHF Steuerlücke, BVG-Abflüsse, Suva-Prävention, Obsan-Pflegerealität und statische vs. bipedale Baustellenrobotik.',
      it: 'Prima analisi sul buco fiscale da 25,1 Mia CHF, deflussi LPP, cofinanziamento Suva, realtà infermieristica Obsan e robotica da cantiere.',
      rm: 'Emprima analisa davart la fora fiscala da 25,1 Mia CHF, deflus da la Cassa da pensiun, prevenziun Suva, tgira Obsan e robotica da plazzal.',
    },
    tags: ['fiscal-math', 'bvg', 'suva', 'obsan', 'robotics'],
  },
  {
    slug: 'entry-02-labor-market-and-insurance',
    series: 'build-diary',
    publishedAt: '2026-12-15',
    readingTimeMin: 6,
    entryNumber: 4,
    availableLangs: ['en', 'fr', 'de', 'it'],
    sourceIds: ['kof-uzh-2026', 'seco-unemp-2026', 'jobsch-ki-2026', 'suva-uvg-2026', 'suva-bms'],
    title: {
      en: 'Build Log (Dec 15) — AI, Automation, and Insurance in the Swiss Labor Market',
      fr: 'Journal (15 déc.) — IA, automatisation et assurances sur le marché du travail suisse',
      de: 'Bautagebuch (15. Dez.) — KI, Automatisierung und Versicherungen am Schweizer Arbeitsmarkt',
      it: 'Diario (15 dic.) — IA, automazione e assicurazioni sul mercato del lavoro svizzero',
      rm: 'Diari (15 dec.) — IA, automatisaziun ed assicuranzas sin il martgà da lavur svizzer',
    },
    summary: {
      en: 'Examining 850,000+ AI-exposed roles, -32% entry-level postings, and how BU/AAP accident insurers can shift from ex-post bonus-malus to active human-AI prevention.',
      fr: 'Analyse de plus de 850 000 postes exposés à l’IA, -32 % d’offres juniors et passage de l’assurance-accidents LAA du bonus-malus à la prévention active.',
      de: 'Analyse von über 850’000 KI-exponierten Stellen, -32 % Einstiegsinseraten und dem Wandel der BU-Versicherer zu aktiver Prävention.',
      it: 'Analisi di oltre 850’000 posti esposti all’IA, -32 % di annunci junior e passaggio delle assicurazioni LAINF alla prevenzione attiva.',
      rm: 'Analisa da passa 850’000 plazzas exponidas a l’IA, -32 % annunzias per juniors e midada tar l’assicuranza d’accidents vers prevenziun activa.',
    },
    tags: ['labor-market', 'insurance', 'suva', 'entry-level'],
  },
  {
    slug: 'entry-03-sovereign-ai-and-pact-1',
    series: 'build-diary',
    publishedAt: '2026-12-16',
    readingTimeMin: 8,
    entryNumber: 5,
    availableLangs: ['en', 'fr', 'de', 'it'],
    sourceIds: ['eth-alps-2026', 'swiss-ai-init', 'bfe-dc-2026', 'vse-deloitte-2026', 'efv-budget-2027'],
    title: {
      en: 'Build Log (Dec 16) — Sovereign Swiss AI, Compute-Tax Math, and the Helvetic Capital Pact',
      fr: 'Journal (16 déc.) — IA souveraine suisse, impôt sur le calcul et Pacte Helvétique 1.0',
      de: 'Bautagebuch (16. Dez.) — Souveräne Schweizer KI, Rechensteuer-Mathematik und Helvetischer Kapitalpakt',
      it: 'Diario (16 dic.) — IA sovrana svizzera, tassa sul calcolo e Patto Elvetico 1.0',
      rm: 'Diari (16 dec.) — IA suverana svizra, taglia da calculaziun e Pact Helvetic 1.0',
    },
    summary: {
      en: 'Testing digital sovereignty across silicon, grids, clouds, and Apertus 1.5, plus a personal reckoning at 37 that sparked the four-engine Helvetic Capital Pact 1.0.',
      fr: 'Test de souveraineté numérique (puces, réseau, cloud, Apertus 1.5), réflexion personnelle à 37 ans et genèse du Pacte Helvétique du Capital 1.0.',
      de: 'Prüfung digitaler Souveränität (Chips, Stromnetz, Cloud, Apertus 1.5), persönliche Bilanz mit 37 und Entwurf des Helvetischen Kapitalpakts 1.0.',
      it: 'Verifica della sovranità digitale (chip, rete, cloud, Apertus 1.5), bilancio personale a 37 anni e nascita del Patto Elvetico del Capitale 1.0.',
      rm: 'Test da suveranitad digitala (chips, rait, cloud, Apertus 1.5), reflexiun persunala cun 37 onns ed emprim sboz dal Pact Helvetic 1.0.',
    },
    tags: ['sovereign-ai', 'compute-tax', 'pact-1'],
  },
  {
    slug: 'entry-04-stress-testing-pact-2',
    series: 'build-diary',
    publishedAt: '2026-12-17',
    readingTimeMin: 8,
    entryNumber: 6,
    availableLangs: ['en', 'fr', 'de', 'it'],
    sourceIds: ['scenario-pact2', 'efv-snb-2026', 'deloitte-pillar2', 'seco-sme-2026', 'ch-vote-nov2026'],
    title: {
      en: 'Build Log (Dec 17) — Stress-Testing Pact 1.0, Pivoting to Pact 2.0, and Running the Numbers',
      fr: 'Journal (17 déc.) — Test de résistance du Pacte 1.0, pivot vers le Pacte 2.0 et bilan chiffré',
      de: 'Bautagebuch (17. Dez.) — Stresstest für Pakt 1.0, Umbau zu Pakt 2.0 und Zahlenprüfung',
      it: 'Diario (17 dic.) — Stress-test del Patto 1.0, svolta verso il Patto 2.0 e verifica dei conti',
      rm: 'Diari (17 dec.) — Test da stress dal Pact 1.0, midada al Pact 2.0 e controlla dals quints',
    },
    summary: {
      en: 'Exposing five constitutional and OECD treaty traps in Pact 1.0, redesigning into debt-free 3-wave Helvetic Pact 2.0, and evaluating 100%, 50%, and 25% execution.',
      fr: 'Mise au jour de cinq pièges constitutionnels et fiscaux du Pacte 1.0, refonte en Pacte Helvétique 2.0 sans dette en 3 vagues et évaluation à 100 %, 50 % et 25 %.',
      de: 'Aufdeckung von fünf Verfassungs- und OECD-Fallen in Pakt 1.0, Neukonzeption als schuldenfreier 3-Wellen-Pakt 2.0 und Bewertung von 100 %, 50 % und 25 %.',
      it: 'Individuazione di cinque trappole costituzionali e OCSE nel Patto 1.0, riprogettazione nel Patto Elvetico 2.0 senza debito in 3 ondate e stima al 100 %, 50 % e 25 %.',
      rm: 'Identificaziun da tschintg traplas constituziunalas e da l’OCDE en il Pact 1.0, refurma en il Pact Helvetic 2.0 senza daivets ed evaluaziun a 100 %, 50 % e 25 %.',
    },
    tags: ['pact-2', 'stress-test', 'sme', 'oecd'],
  },
  {
    slug: 'entry-05-why-build-an-open-source-simulator',
    series: 'build-diary',
    publishedAt: '2026-12-18',
    readingTimeMin: 4,
    entryNumber: 7,
    availableLangs: ['en', 'fr', 'de', 'it'],
    sourceIds: ['scenario-5pillar', 'scenario-pact2'],
    title: {
      en: 'Build Log (Dec 18) — Why Build an Open-Source Simulator?',
      fr: 'Journal (18 déc.) — Pourquoi construire un simulateur open source ?',
      de: 'Bautagebuch (18. Dez.) — Warum einen Open-Source-Simulator bauen?',
      it: 'Diario (18 dic.) — Perché costruire un simulatore open source?',
      rm: 'Diari (18 dec.) — Pertge construir in simulatur open source?',
    },
    summary: {
      en: 'Why static reports fail busy readers and how an interactive, multilingual open-source sandbox can spark constructive direct-democracy conversations.',
      fr: 'Pourquoi les rapports statiques peinent à convaincre et comment un outil interactif multilingue et open source peut nourrir le débat démocratique.',
      de: 'Warum statische Berichte überfordern und wie ein interaktives, mehrsprachiges Open-Source-Werkzeug konstruktive Gespräche in der Schweiz anstösst.',
      it: 'Perché i rapporti statici non bastano e come uno strumento interattivo multilingue e open source può stimolare il dibattito civico.',
      rm: 'Pertge che rapports statics na bastan betg e co in utensil interactiv pluriling ed open source po sustegnair il dialog democratic.',
    },
    tags: ['civic-tech', 'open-source', 'mission'],
  },
  {
    slug: 'entry-06-designing-an-app-for-the-people',
    series: 'build-diary',
    publishedAt: '2026-12-19',
    readingTimeMin: 5,
    entryNumber: 8,
    availableLangs: ['en', 'fr', 'de', 'it'],
    sourceIds: ['bsv-contrib', 'bfs-sake-2026', 'seco-unemp-2026', 'obsan-05-26', 'suva-uvg-2026'],
    title: {
      en: 'Build Log (Dec 19) — Designing an App for the People',
      fr: 'Journal (19 déc.) — Concevoir une application par le peuple, pour le peuple',
      de: 'Bautagebuch (19. Dez.) — Eine Web-App vom Volk, für das Volk entwerfen',
      it: 'Diario (19 dic.) — Progettare un’app del popolo, per il popolo',
      rm: 'Diari (19 dec.) — Concepir ina applicaziun dal pievel, per il pievel',
    },
    summary: {
      en: 'Locking in citizen-proposed scenario framing, zero-cost client-side math, 5-language support including Romansh, full data lineage, and scope-creep discipline.',
      fr: 'Cadrage des scénarios citoyens illustratifs, calculs côté client sans serveur, 5 langues dont le romanche, traçabilité complète et maîtrise du périmètre.',
      de: 'Einordnung als Bürgervorschlag, kostenlose Browser-Berechnung, 5 Sprachen inklusive Rätoromanisch, volle Datenherkunft und Schutz vor Scope Creep.',
      it: 'Inquadramento come proposte cittadine illustrative, calcolo lato client a costo zero, 5 lingue incluso il romancio e tracciabilità completa.',
      rm: 'Definiziun sco propostas da burgais illustrativas, calculaziun gratuita en il navigatur, 5 linguas inclusiv rumantsch e derivanza cumpletta.',
    },
    tags: ['design', 'i18n', 'romansh', 'transparency'],
  },
  {
    slug: 'entry-07-sovereignty-and-launch',
    series: 'build-diary',
    publishedAt: '2026-12-20',
    readingTimeMin: 5,
    entryNumber: 9,
    availableLangs: ['en', 'fr', 'de', 'it'],
    sourceIds: ['eth-alps-2026', 'hslu-ai-2026', 'scenario-pact2'],
    title: {
      en: 'Build Log (Dec 20) — Sovereignty, Sanity Checks, and Launching the Helvetic Pact Simulator',
      fr: 'Journal (20 déc.) — Souveraineté sélective, contrôles qualité et lancement du simulateur',
      de: 'Bautagebuch (20. Dez.) — Selektive Souveränität, Qualitätsprüfung und Live-Start des Simulators',
      it: 'Diario (20 dic.) — Sovranità selettiva, controlli di qualità e lancio del simulatore',
      rm: 'Diari (20 dec.) — Suveranitad selectiva, controlla da qualitad e lantschada dal simulatur',
    },
    summary: {
      en: 'From selective sovereignty (zero runtime AI) and verified-sources discipline to 6-phase QA passing 100% and going live at helvetic-pact.ch.',
      fr: 'De la souveraineté sélective (zéro IA à l’exécution) et des sources vérifiées jusqu’à l’audit QA en 6 phases réussi à 100 % et la mise en ligne sur helvetic-pact.ch.',
      de: 'Von selektiver Souveränität (null KI zur Laufzeit) und geprüften Quellen bis zum bestandenen 6-Phasen-QA-Audit und dem Launch auf helvetic-pact.ch.',
      it: 'Dalla sovranità selettiva (zero IA a runtime) e fonti verificate fino al superamento al 100 % dell’audit QA in 6 fasi su helvetic-pact.ch.',
      rm: 'Da la suveranitad selectiva (nagina IA en funcziun) e funtaunas verifitgadas fin a l’audit QA en 6 fasas ed il start sin helvetic-pact.ch.',
    },
    tags: ['launch', 'qa', 'sovereignty', 'cloudflare'],
  },
  {
    slug: 'series-00-overview',
    series: 'journalistic',
    publishedAt: '2026-12-15',
    readingTimeMin: 4,
    availableLangs: ['en', 'fr', 'de', 'it'],
    sourceIds: ['bfs-sake-2026', 'seco-unemp-2026', 'kof-uzh-2026', 'bfe-dc-2026', 'oak-bv-2026', 'suva-uvg-2026', 'obsan-05-26'],
    title: {
      en: 'Series Overview — The Swiss AI Transition: Three Arcs, Eight Parts',
      fr: 'Présentation de la série — La transition IA suisse : trois arcs, huit volets',
      de: 'Serienübersicht — Der Schweizer KI-Wandel: Drei Bögen, acht Teile',
      it: 'Panoramica della serie — La transizione IA svizzera: tre archi, otto parti',
      rm: 'Survista da la seria — La transiziun IA svizra: trais artgs, otg parts',
    },
    summary: {
      en: 'Editorial roadmap, methodological standards, illustrative stress-test guardrails, and the master primary-source directory for The Swiss AI Transition.',
      fr: 'Fil conducteur éditorial, normes méthodologiques, garde-fous des tests de résistance et répertoire complet des sources primaires suisses.',
      de: 'Redaktioneller Leitfaden, methodische Standards, Stresstest-Leitplanken und Gesamtverzeichnis der offiziellen Schweizer Primärquellen.',
      it: 'Mappa editoriale, standard metodologici, criteri degli stress-test e repertorio completo delle fonti primarie svizzere.',
      rm: 'Plan editorial, standards metodologics, criteris dals tests da stress e register cumplet da las funtaunas primaras svizras.',
    },
    tags: ['overview', 'methodology', 'sources'],
  },
  {
    slug: 'series-01-two-speed-labor',
    series: 'journalistic',
    publishedAt: '2026-12-15',
    readingTimeMin: 7,
    availableLangs: ['en', 'fr', 'de', 'it'],
    sourceIds: ['bfs-sake-2026', 'seco-unemp-2026', 'kof-uzh-2026', 'jobsch-ki-2026', 'hslu-ai-2026', 'pwc-ai-2026', 'einstain-2026', 'swissai-2025', 'sotomo-vita-2026'],
    title: {
      en: 'Part 1 of 8 — The Plot Twist Nobody Ordered: Switzerland’s Two-Speed Labor Market',
      fr: 'Volet 1/8 — Le rebondissement imprévu : un marché du travail suisse à deux vitesses',
      de: 'Teil 1/8 — Die unerwartete Wende: Der Schweizer Arbeitsmarkt im Zwei-Geschwindigkeiten-Modus',
      it: 'Parte 1/8 — La svolta inattesa: il mercato del lavoro svizzero a due velocità',
      rm: 'Part 1/8 — La vieulta nunspetgada: il martgà da lavur svizzer a duas sveltezzas',
    },
    summary: {
      en: 'Where 73% of generative AI users deploy it at work, entry-level white-collar postings fell 32%, and trades plus nursing face acute human shortages.',
      fr: 'Là où 73 % des utilisateurs d’IA générative l’emploient au travail, les postes juniors chutent de 32 % tandis que les métiers manuels et les soins manquent de bras.',
      de: 'Wo 73 % der GenKI-Nutzenden sie im Beruf einsetzen, sinken Einstiegsstellen um 32 %, während Handwerk und Pflege akut Fachkräfte suchen.',
      it: 'Dove il 73 % degli utenti usa l’IA generativa sul lavoro, gli annunci junior calano del 32 % mentre artigianato e sanità soffrono gravi carenze.',
      rm: 'Nua che 73 % dals utilisaders utiliseschan l’IA generativa a la lavur, crodan las plazzas per juniors per 32 % entant ch’i manca persunal en l’artisanat e la tgira.',
    },
    tags: ['labor-market', 'kof', 'seco', 'bfs'],
  },
  {
    slug: 'series-02-fiscal-scissors-and-bvg',
    series: 'journalistic',
    publishedAt: '2026-12-15',
    readingTimeMin: 7,
    availableLangs: ['en', 'fr', 'de', 'it'],
    sourceIds: ['bsv-contrib', 'bfs-wages-2024', 'skos-2027', 'ch-vote-nov2026', 'compenswiss-2025', 'efv-budget-2027', 'bfs-pensions-2024', 'oak-bv-2026', 'bsv-bvg'],
    title: {
      en: 'Part 2 of 8 — Algorithms Don’t Pay AHV: The Fiscal Scissors and Your Pension Statement',
      fr: 'Volet 2/8 — Les algorithmes ne cotisent pas à l’AVS : ciseaux fiscaux et 2e pilier',
      de: 'Teil 2/8 — Algorithmen zahlen keine AHV: Die Fiskalschere und Ihr Pensionskassen-Ausweis',
      it: 'Parte 2/8 — Gli algoritmi non versano l’AVS: forbice fiscale e 2° pilastro',
      rm: 'Part 2/8 — Algoritms na pajan nagina AVS: las forschs fiscalas e la 2. pitga',
    },
    summary: {
      en: 'Stress-testing the 18-month ALV cliff (CHF 35.8 Bn peak / CHF 25.1 Bn permanent gap) and why losing a tech role at 45 can cut BVG pensions by two-thirds.',
      fr: 'Test de résistance sur le seuil des 18 mois d’AC (pic à 35,8 Mia / déficit durable de 25,1 Mia CHF) et chute de deux tiers du 2e pilier à 45 ans.',
      de: 'Stresstest der 18-Monats-ALV-Klippe (35,8 Mrd. Spitze / 25,1 Mrd. CHF Strukturlücke) und warum ein Jobverlust mit 45 die BVG-Rente um zwei Drittel kürzt.',
      it: 'Stress-test della soglia di 18 mesi AD (picco 35,8 Mia / disavanzo strutturale 25,1 Mia CHF) e taglio di due terzi della rendita LPP a 45 anni.',
      rm: 'Test da stress da la limita da 18 mais AD (pic da 35,8 Mia / deficit permanent da 25,1 Mia CHF) e perdita da dus terzs da la renta Cassa da pensiun cun 45 onns.',
    },
    tags: ['fiscal-scissors', 'ahv', 'alv', 'bvg'],
  },
  {
    slug: 'series-03-why-taxing-robots-fails',
    series: 'journalistic',
    publishedAt: '2026-12-15',
    readingTimeMin: 6,
    availableLangs: ['en', 'fr', 'de', 'it'],
    sourceIds: ['bfe-dc-2026', 'fc-ftt-report', 'kpmg-tax-2026', 'deloitte-pillar2', 'fedlex-dbg', 'swissvotes-ubi', 'scenario-5pillar'],
    title: {
      en: 'Part 3 of 8 — Why "Tax the Robots" Fails — And the Math That Actually Works',
      fr: 'Volet 3/8 — Pourquoi « taxer les robots » échoue — et l’équation qui fonctionne',
      de: 'Teil 3/8 — Warum «Roboter besteuern» scheitert — und welche Rechnung aufgeht',
      it: 'Parte 3/8 — Perché «tassare i robot» fallisce — e la matematica che funziona',
      rm: 'Part 3/8 — Pertge che «tagliar ils robots» fa naufragi — ed il quint che funcziuna',
    },
    summary: {
      en: 'Evaluating Swiss compute-power taxes (CHF 0.3 Bn), micro-taxes, unilateral corporate hikes, and UBI against a realistic Five-Pillar Rebalancing package.',
      fr: 'Évaluation de la taxe sur l’électricité des datacenters (0,3 Mia CHF), de la micro-taxe et du RBI face à un rééquilibrage réaliste à cinq piliers.',
      de: 'Prüfung von Rechenzentrums-Stromsteuern (0,3 Mrd. CHF), Mikrosteuern und BGE gegenüber einem realistischen Fünf-Säulen-Ausgleichspaket.',
      it: 'Valutazione di tasse elettriche sui data center (0,3 Mia CHF), micro-tasse e reddito di base rispetto a un riequilibrio a cinque pilastri.',
      rm: 'Valitaziun da taglias sin centers da datas (0,3 Mia CHF), microtaglias e renta da basa envers in pachet realisabel a tschintg pitgas.',
    },
    tags: ['tax-policy', 'compute-tax', 'five-pillar'],
  },
  {
    slug: 'series-04-nursing-fallacy',
    series: 'journalistic',
    publishedAt: '2026-12-15',
    readingTimeMin: 7,
    availableLangs: ['en', 'fr', 'de', 'it'],
    sourceIds: ['obsan-05-26', 'obsan-pflemo', 'zh-pflege', 'bfs-wages-2024'],
    title: {
      en: 'Part 4 of 8 — The "Just Retrain Into Nursing" Fallacy',
      fr: 'Volet 4/8 — L’illusion du « il suffit de se reconvertir dans les soins »',
      de: 'Teil 4/8 — Der Trugschluss vom «einfach in die Pflege umschulen»',
      it: 'Parte 4/8 — L’illusione del «basta riqualificarsi come infermieri»',
      rm: 'Part 4/8 — L’illusiun dal «sa scolastrar simplamain en la tgira»',
    },
    summary: {
      en: 'Why Obsan data shows tertiary nursing is no overflow valve for white-collar layoffs, why over half exit by age 40, and where adjacent health-AI roles fit.',
      fr: 'Pourquoi les données Obsan montrent que les soins tertiaires ne peuvent absorber les licenciements de bureau et comment l’IA administrative aide à retenir le personnel.',
      de: 'Warum Obsan-Daten zeigen, dass die Tertiärpflege kein Auffangbecken für Büro-Entlassungen ist, und wo angrenzende Health-KI-Rollen helfen.',
      it: 'Perché i dati Obsan dimostrano che l’infermieristica terziaria non assorbe i licenziamenti d’ufficio e dove servono ruoli sanitari adiacenti.',
      rm: 'Pertge che las datas d’Obsan mussan che la tgira terziara n’è nagin ventile per relaschadas d’uffizi e nua che rollas d’IA en sanadad gidan.',
    },
    tags: ['healthcare', 'obsan', 'retraining'],
  },
  {
    slug: 'series-05-ai-that-saves-backs',
    series: 'journalistic',
    publishedAt: '2026-12-15',
    readingTimeMin: 7,
    availableLangs: ['en', 'fr', 'de', 'it'],
    sourceIds: ['suva-uvg-2026', 'suva-bms', 'bgbau-de'],
    title: {
      en: 'Part 5 of 8 — AI That Saves Backs, Not Just Budgets',
      fr: 'Volet 5/8 — L’IA qui protège les dos, pas seulement les budgets',
      de: 'Teil 5/8 — KI, die Rücken schützt — nicht nur Budgets',
      it: 'Parte 5/8 — L’IA che salva la schiena, non solo i bilanci',
      rm: 'Part 5/8 — IA che protegia il dies, betg mo ils budgets',
    },
    summary: {
      en: 'Cutting Switzerland’s 280,000+ annual occupational accidents with edge vision, exoskeletons, .NeuroRestore, and shifting Suva toward ex-ante safety co-financing.',
      fr: 'Réduire les plus de 280 000 accidents professionnels annuels grâce à la vision embarquée, aux exosquelettes et au cofinancement préventif de la Suva.',
      de: 'Über 280’000 Berufsunfälle pro Jahr mit Edge-Vision, Exoskeletten und einer vorausschauenden Suva-Präventionsprämie senken.',
      it: 'Ridurre gli oltre 280’000 infortuni sul lavoro annui con visione edge, esoscheletri e cofinanziamento preventivo della Suva.',
      rm: 'Reducir ils passa 280’000 accidents da lavur ad onn cun visiun edge, exoschelets ed ina premia da prevenziun Suva.',
    },
    tags: ['safety-tech', 'suva', 'exoskeletons'],
  },
  {
    slug: 'series-06-humanoids-vs-real-robots',
    series: 'journalistic',
    publishedAt: '2026-12-15',
    readingTimeMin: 7,
    availableLangs: ['en', 'fr', 'de', 'it'],
    sourceIds: ['seco-maschv'],
    title: {
      en: 'Part 6 of 8 — Why Humanoids Will Fall Flat — While Real Construction Robots Already Scale',
      fr: 'Volet 6/8 — Pourquoi les humanoïdes chutent — alors que les vrais robots de chantier décollent',
      de: 'Teil 6/8 — Warum Humanoide stürzen — während echte Baustellenroboter längst skalieren',
      it: 'Parte 6/8 — Perché gli umanoidi cadono — mentre i veri robot da cantiere già scalano',
      rm: 'Part 6/8 — Pertge che humanoids crodan — entant che vairs robots da plazzal creschan gia',
    },
    summary: {
      en: 'How the Jan 20, 2027 Swiss MaschV / ISO 10218:2025 Safe Torque Off physics blocks bipedal humanoids while statically stable machines compress crew ratios today.',
      fr: 'Comment la physique du Safe Torque Off (OMach 2027 / ISO 10218:2025) bloque les humanoïdes bipèdes tandis que les engins stables compriment déjà les équipes.',
      de: 'Wie die Safe-Torque-Off-Physik (MaschV 2027 / ISO 10218:2025) zweibeinige Humanoide bremst, während stabile Baumaschinen bereits Teamgrössen verändern.',
      it: 'Come la fisica Safe Torque Off (OMacch 2027 / ISO 10218:2025) frena gli umanoidi bipedi mentre le macchine stabili già riducono le squadre.',
      rm: 'Co la fisica Safe Torque Off (MaschV 2027 / ISO 10218:2025) blochescha humanoids entant che maschinas stablas compresseschan gia las equipas.',
    },
    tags: ['robotics', 'maschv', 'construction'],
  },
  {
    slug: 'series-07-the-real-prize',
    series: 'journalistic',
    publishedAt: '2026-12-15',
    readingTimeMin: 6,
    availableLangs: ['en', 'fr', 'de', 'it'],
    sourceIds: ['swiss-ai-init', 'eth-alps-2026', 'efv-snb-2026'],
    title: {
      en: 'Part 7 of 8 — The Real Prize: Turning AI Into Time, Care, and Shared Wealth',
      fr: 'Volet 7/8 — Le véritable enjeu : convertir l’IA en temps, en soins et en richesse partagée',
      de: 'Teil 7/8 — Der eigentliche Gewinn: KI in Zeit, Pflege und geteilten Wohlstand verwandeln',
      it: 'Parte 7/8 — Il vero premio: trasformare l’IA in tempo, cura e ricchezza condivisa',
      rm: 'Part 7/8 — Il vair gudogn: transfurmar l’IA en temp, tgira e bainstanza cundividida',
    },
    summary: {
      en: 'Four dividends beyond deficit firefighting: rescuing healthcare from paperwork, taking productivity in time, broadening capital ownership, and open Swiss AI.',
      fr: 'Quatre dividendes au-delà du budget : libérer les soins de la paperasse, partager les gains en temps, élargir la propriété du capital et bâtir une IA suisse ouverte.',
      de: 'Vier Dividenden jenseits der Budgetsanierung: Pflege entlasten, Zeit gewinnen, Kapitalbesitz verbreitern und offene Schweizer KI als Infrastruktur aufbauen.',
      it: 'Quattro dividendi oltre i conti pubblici: liberare la sanità dalla burocrazia, guadagnare tempo, ampliare la proprietà del capitale e costruire IA aperta.',
      rm: 'Quatter dividends sur il budget ora: distgargiar la tgira, gudagnar temp, schlargiar la proprietad da chapital e construir IA svizra averta.',
    },
    tags: ['dividends', 'care', 'wealth', 'open-ai'],
  },
  {
    slug: 'series-08-2027-swiss-playbook',
    series: 'journalistic',
    publishedAt: '2026-12-15',
    readingTimeMin: 6,
    availableLangs: ['en', 'fr', 'de', 'it'],
    sourceIds: ['sbfi-subsidies', 'ict-ai-spec', 'bakom-ai', 'fedlex-consult'],
    title: {
      en: 'Part 8 of 8 — Your Move: A Practical Swiss Playbook for 2027',
      fr: 'Volet 8/8 — À vous de jouer : guide d’action suisse pour 2027',
      de: 'Teil 8/8 — Ihr Zug: Ein praktisches Schweizer Handbuch für 2027',
      it: 'Parte 8/8 — Tocca a voi: un manuale pratico svizzero per il 2027',
      rm: 'Part 8/8 — Vossa mossa: in manual pratic svizzer per il 2027',
    },
    summary: {
      en: 'A 3-track Swiss action calendar for 2027: GAV/CCT workplace clauses, 50% federal SBFI upskilling subsidies, and the Spring 2027 AI law consultation.',
      fr: 'Calendrier d’action 2027 en trois axes : clauses IA dans les CCT, subventions fédérales SEFRI à 50 % et consultation sur la loi suisse sur l’IA.',
      de: 'Aktionskalender 2027 in drei Spuren: KI-Klauseln in GAV, 50-%-SBFI-Weiterbildungsbeiträge und Vernehmlassung zum Schweizer KI-Gesetz.',
      it: 'Calendario d’azione 2027 in tre tracce: clausole IA nei CCL, sussidi federali SEFRI al 50 % e consultazione sulla legge svizzera sull’IA.',
      rm: 'Chalender d’acziun 2027 en trais pistas: clausulas IA en contracts collectivs, subvenziuns federalas SEFRI da 50 % e consultaziun davart la lescha d’IA.',
    },
    tags: ['playbook', '2027', 'sbfi', 'direct-democracy'],
  },
  {
    slug: 'series-09-sovereign-alpine-cloud',
    series: 'journalistic',
    publishedAt: '2026-12-16',
    readingTimeMin: 6,
    availableLangs: ['en', 'fr', 'de', 'it'],
    sourceIds: ['eth-alps-2026', 'swiss-ai-init', 'bfe-dc-2026', 'vse-deloitte-2026'],
    title: {
      en: 'Part 9 (Bonus) — The Sovereign Alpine Cloud: What Happens If Switzerland Enforces Its Own AI?',
      fr: 'Volet 9 (Bonus) — Le nuage alpin souverain : que se passe-t-il si la Suisse impose sa propre IA ?',
      de: 'Teil 9 (Bonus) — Die souveräne Alpen-Cloud: Was passiert, wenn die Schweiz eigene KI vorschreibt?',
      it: 'Parte 9 (Bonus) — Il cloud alpino sovrano: cosa succede se la Svizzera impone la propria IA?',
      rm: 'Part 9 (Bonus) — Il cloud alpin suveran: tge capita sche la Svizra prescriva sia atgna IA?',
    },
    summary: {
      en: 'Auditing the 4-layer sovereign stack—foreign GPUs, winter grid bottlenecks, CLOUD Act vs. local clouds, and Apertus 1.5 benchmarks—to make the case for tiered sovereignty.',
      fr: 'Audit des 4 couches souveraines (puces, réseau d’hiver, CLOUD Act, bancs d’essai Apertus 1.5) en faveur d’une souveraineté sélective plutôt que de l’autarcie.',
      de: 'Prüfung der 4 Souveränitätsschichten (Chips, Winterstromnetz, CLOUD Act, Apertus-1.5-Benchmarks) für gestufte Souveränität statt Autarkie.',
      it: 'Analisi dei 4 livelli di sovranità (chip, rete invernale, CLOUD Act, benchmark Apertus 1.5) a favore di una sovranità selettiva.',
      rm: 'Analisa dals 4 nivels da suveranitad (chips, rait d’enviern, CLOUD Act, benchmarks Apertus 1.5) per ina suveranitad selectiva empè d’autarchia.',
    },
    tags: ['sovereign-ai', 'apertus', 'cloud', 'grid'],
  },
  {
    slug: 'series-10-sovereign-ai-tax-math',
    series: 'journalistic',
    publishedAt: '2026-12-16',
    readingTimeMin: 6,
    availableLangs: ['en', 'fr', 'de', 'it'],
    sourceIds: ['bfe-dc-2026', 'vse-deloitte-2026', 'efv-budget-2027', 'deloitte-pillar2'],
    title: {
      en: 'Part 10 (Bonus) — Does Sovereign AI Fix the Compute-Tax Math — And Would Europe Change the Equation?',
      fr: 'Volet 10 (Bonus) — L’IA souveraine corrige-t-elle l’équation fiscale — et l’Europe changerait-elle la donne ?',
      de: 'Teil 10 (Bonus) — Löst souveräne KI die Rechensteuer-Rechnung — und würde Europa sie verändern?',
      it: 'Parte 10 (Bonus) — L’IA sovrana risolve i conti della tassa sul calcolo — e l’Europa cambierebbe l’equazione?',
      rm: 'Part 10 (Bonus) — Schlia l’IA suverana il quint da la taglia da calculaziun — e midass l’Europa l’equaziun?',
    },
    summary: {
      en: 'Why repatriating 7.0 TWh of compute yields only CHF 0.70 Bn (2.8% of the gap), and how Europe changes shared capex and tax-arbitrage gravity instead.',
      fr: 'Pourquoi rapatrier 7,0 TWh ne rapporte que 0,70 Mia CHF (2,8 % du déficit) et comment l’Europe change plutôt l’échelle d’investissement et la coordination fiscale.',
      de: 'Warum 7,0 TWh Inland-Rechenleistung nur 0,70 Mrd. CHF (2,8 % der Lücke) bringen und wie Europa stattdessen bei Capex und Steuerkoordination hilft.',
      it: 'Perché rimpatriare 7,0 TWh rende solo 0,70 Mia CHF (2,8 % del divario) e come l’Europa cambia invece scala di investimento e coordinamento fiscale.',
      rm: 'Pertge che repatriar 7,0 TWh porta mo 0,70 Mia CHF (2,8 % da la fora) e co che l’Europa mida enstagl la scala d’investiziuns e la coordinaziun fiscala.',
    },
    tags: ['compute-tax', 'europe', 'fiscal-math'],
  },
  {
    slug: 'series-11-epilogue-helvetic-pact',
    series: 'journalistic',
    publishedAt: '2026-12-17',
    readingTimeMin: 9,
    availableLangs: ['en', 'fr', 'de', 'it'],
    sourceIds: ['scenario-pact2', 'seco-sme-2026', 'efv-snb-2026', 'deloitte-pillar2', 'efv-budget-2027', 'ch-vote-nov2026'],
    title: {
      en: 'Epilogue (4 Parts) — The Helvetic Pact: A Human–AI Dialogue on Rebuilding the Social Contract',
      fr: 'Épilogue (4 volets) — Le Pacte Helvétique : un dialogue humain–IA pour refonder le contrat social',
      de: 'Epilog (4 Teile) — Der Helvetische Pakt: Ein Mensch-KI-Dialog über den neuen Gesellschaftsvertrag',
      it: 'Epilogo (4 parti) — Il Patto Elvetico: un dialogo umano–IA per ricostruire il contratto sociale',
      rm: 'Epilog (4 parts) — Il Pact Helvetic: in dialog uman–IA per renovar il contract social',
    },
    summary: {
      en: 'From Pact 1.0 to the constitutional veto check, the 3-wave debt-free Helvetic Pact 2.0, full 100%/50%/25% math benchmarks, and a closing human–AI parting note.',
      fr: 'Du Pacte 1.0 à l’épreuve du veto constitutionnel, au Pacte Helvétique 2.0 sans dette en 3 vagues, aux bilans à 100 %/50 %/25 % et à la note finale.',
      de: 'Von Pakt 1.0 über den Verfassungsveto-Check zum schuldenfreien 3-Wellen-Pakt 2.0 samt 100-%/50-%/25-%-Bilanz und Schlusswort.',
      it: 'Dal Patto 1.0 alla prova dei veti costituzionali, al Patto Elvetico 2.0 senza debito in 3 ondate, ai conti al 100 %/50 %/25 % e alla nota conclusiva.',
      rm: 'Dal Pact 1.0 sur l’emprova dal veto constituziunal al Pact Helvetic 2.0 senza daivets en 3 undas, als quints a 100 %/50 %/25 % ed a la nota finala.',
    },
    tags: ['epilogue', 'pact-2', 'dialogue', 'sme'],
  },
  {
    slug: 'field-notes-01-stress-testing-pension-housing',
    series: 'journalistic',
    publishedAt: '2026-12-21',
    readingTimeMin: 4,
    availableLangs: ['en', 'fr', 'de', 'it'],
    sourceIds: ['bsv-bvg', 'oak-bv-2026', 'seco-unemp-2026', 'scenario-pact2'],
    title: {
      en: 'Field Notes — Stress-Testing the "Helvetic 2.0" Pension & Housing Assumptions',
      fr: 'Notes de terrain — Test de résistance des hypothèses « Helvetic 2.0 » sur les retraites et le logement',
      de: 'Feldnotizen — Stresstest der «Helvetic 2.0»-Annahmen zu Renten und Wohnen',
      it: 'Note sul campo — Stress-test delle ipotesi «Helvetic 2.0» su pensioni e alloggi',
      rm: 'Notas dal champ — Test da stress da las ipotesas «Helvetic 2.0» davart rentas ed abitar',
    },
    summary: {
      en: 'Auditing BVG Art. 46/47a portability, ALV retirement gaps, and Swiss Economics housing data to replace broad pitches with surgical pension and rent-subsidy reforms.',
      fr: 'Audit de la portabilité LPP (art. 46/47a), des lacunes AC et des données Swiss Economics sur le logement pour privilégier des réformes chirurgicales et la Subjektförderung.',
      de: 'Prüfung von BVG Art. 46/47a, ALV-Vorsorgelücken und Swiss-Economics-Wohndaten: warum gezielte Reformen und Subjektförderung schneller wirken als Genossenschaften.',
      it: 'Verifica della portabilità LPP (art. 46/47a), delle lacune AD e dei dati Swiss Economics sugli alloggi per sostituire grandi slogan con riforme mirate e Subjektförderung.',
      rm: 'Controlla da la portabilitad LPP (art. 46/47a), da las largias AD e da las datas da Swiss Economics per refurmas precisas e sustegns mirads per tschains.',
    },
    tags: ['field-notes', 'bvg', 'housing', 'pact-2'],
  },
];

export type DiaryLangArticleModule = {
  default: DiaryArticleBody;
};

const ARTICLE_LOADERS: Record<string, () => Promise<DiaryArticleModule>> =
  import.meta.glob<DiaryArticleModule>('./diaryContent/*.ts');

const LANG_ARTICLE_LOADERS: Record<string, () => Promise<DiaryLangArticleModule>> =
  import.meta.glob<DiaryLangArticleModule>('./diaryContent/{fr,de,it}/*.ts');

export function getDiaryEntryMeta(slug: string): DiaryEntryMeta | undefined {
  return DIARY_ENTRIES.find((entry) => entry.slug === slug);
}

export async function loadDiaryArticleBody(
  slug: string,
  lang: SupportedLang,
): Promise<DiaryArticleBody | null> {
  if (lang === 'fr' || lang === 'de' || lang === 'it') {
    const langKey = `./diaryContent/${lang}/${slug}.ts`;
    const langLoader = LANG_ARTICLE_LOADERS[langKey];
    if (langLoader) {
      const mod = await langLoader();
      return mod.default;
    }
  }
  const key = `./diaryContent/${slug}.ts`;
  const loader = ARTICLE_LOADERS[key];
  if (!loader) return null;
  const mod = await loader();
  return mod.default[lang] ?? mod.default.en ?? null;
}
