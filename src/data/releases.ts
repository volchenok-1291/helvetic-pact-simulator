import type { SupportedLang } from '../i18n';

export interface ReleaseNote {
  version: string;
  date: string;
  status: 'released' | 'upcoming';
  title: Record<SupportedLang, string>;
  summary: Record<SupportedLang, string>;
  highlights: Record<SupportedLang, string[]>;
}

export const RELEASES: ReleaseNote[] = [
  {
    version: 'v1.2.0',
    date: '2026-12-21',
    status: 'released',
    title: {
      en: 'Statutory 2027 Alignment, Surgical BVG Portability & Housing Shield Realism',
      fr: 'Alignement légal 2027, portabilité LPP ciblée & réalisme du bouclier logement',
      de: 'Rechtsstand 2027, gezielte BVG-Portabilität & Wohnschutz-Realismus',
      it: 'Allineamento legale 2027, portabilità LPP mirata & realismo scudo abitativo',
      rm: 'Aliniament legal 2027, portabladad LPP precisa & realissem dal scut d’abitar',
    },
    summary: {
      en: 'Updates all AHV, BVG, and EL thresholds to official January 1, 2027 Swiss statutory figures, replaces the binary Portable BVG toggle with four surgical policy levers, introduces the Subjektförderung vs. Objektförderung Housing Shield, and adds the 6-cohort household exposure engine.',
      fr: 'Met à jour tous les seuils AVS, LPP et PC selon les valeurs légales suisses du 1er janvier 2027, remplace le bouton binaire LPP portable par quatre leviers ciblés, introduit le bouclier logement (aide à la personne vs à la pierre) et ajoute le moteur d’exposition à 6 cohortes.',
      de: 'Aktualisiert alle AHV-, BVG- und EL-Grenzwerte auf den offiziellen Schweizer Rechtsstand vom 1. Januar 2027, ersetzt den binären Portable-BVG-Schalter durch vier gezielte Hebel, führt den Wohnschutz-Split (Subjekt- vs. Objektförderung) ein und ergänzt die 6-Kohorten-Haushaltsmatrix.',
      it: 'Aggiorna tutte le soglie AVS, LPP e PC ai valori legali svizzeri del 1° gennaio 2027, sostituisce il selettore binario LPP portatile con quattro leve mirate, introduce lo scudo abitativo (Subjektförderung vs. Objektförderung) e aggiunge il motore di esposizione a 6 coorti.',
      rm: 'Actualisescha tut las limitas AVS, LPP e PC tenor ils valurs legals svizzers dal 1. da schaner 2027, remplazza il buttun binar LPP portabla cun quatter levers precis, introducescha il scut d’abitar (Subjektförderung vs. Objektförderung) ed agiunta la matritga da 6 cohortas.',
    },
    highlights: {
      en: [
        '2027 Swiss Law Baseline: Official Jan 1, 2027 figures in constants_2027.json (BVG entry CHF 23,040; coordination deduction CHF 26,880; 2.0% min interest; regional EL rent caps CHF 19,260 / 18,600 / 16,980; AHV max gross CHF 33,280).',
        'Surgical BVG Controls: Automatic Art. 46 multi-job aggregation (15% opt-in vs. 95% auto), 3-way Coordination Deduction formula (flat, pro-rated, 20%), and ALV/Retraining BVG savings credits (0%–10%) with optional 4.5% equity default for vested-benefits accounts.',
        'Housing Shield Realism (Subjekt vs. Objekt): Splits housing relief into immediate means-tested rent relief (95% targeting, 0-yr lag) and cost-rent cooperatives (10–15 yr ramp, 40% lock-in leakage, 35% cantonal opportunity cost), with a 2027–2030 Construction Lag Alert and direct feed into Tab 1 & Tab 2.',
        '6-Cohort Exposure Engine & Legacy Migration: Groups displaced households across 6 weighted cohorts (sum = 1.00) and automatically migrates legacy portableBvgCoop: true links to autoArt46: true, coordMode: prorated, and subjektBudget: 0.8.',
      ],
      fr: [
        'Base légale suisse 2027 : chiffres officiels au 1er janv. 2027 dans constants_2027.json (seuil d’entrée LPP 23 040 CHF ; déduction de coordination 26 880 CHF ; intérêt min. 2,0% ; plafonds de loyer PC 19 260 / 18 600 / 16 980 CHF ; AVS max 33 280 CHF).',
        'Leviers LPP ciblés : agrégation automatique art. 46 multi-emplois (15% facultatif vs 95% auto), formule de coordination à 3 choix (forfait, prorata, 20%) et bonifications AC/reconversion (0%–10%) avec option actions 4,5% sur le libre passage.',
        'Réalisme du bouclier logement (Subjekt vs Objekt) : distingue l’aide directe au loyer (ciblage 95%, délai 0 an) des coopératives (montée 10–15 ans, 40% d’aubaine, 35% coût d’opportunité cantonal), avec alerte de délai 2027–2030 et flux directs dans les onglets 1 et 2.',
        'Matrice à 6 cohortes & migration : répartit les ménages déplacés en 6 cohortes pondérées (somme = 1,00) et migre automatiquement les anciens liens portableBvgCoop: true vers autoArt46: true, coordMode: prorated et subjektBudget: 0,8.',
      ],
      de: [
        'Schweizer Rechtsstand 2027: Offizielle Werte per 1. Jan. 2027 in constants_2027.json (BVG-Eintrittsschwelle CHF 23’040; Koordinationsabzug CHF 26’880; 2,0% Mindestzins; regionale EL-Mietzinsmaxima CHF 19’260 / 18’600 / 16’980; AHV max. CHF 33’280).',
        'Gezielte BVG-Steuerung: Automatische Art. 46 Mehrfachbeschäftigungs-Aggregation (15% Opt-in vs. 95% Auto), 3-teilige Koordinationsabzugs-Formel (Pauschal, Pro rata, 20%) und ALV-/Umschulungs-Spargutschriften (0%–10%) mit optionalem 4,5%-Aktien-Standard.',
        'Wohnschutz-Realismus (Subjekt vs. Objekt): Trennt bedarfsgeprüfte Mietzuschüsse (95% Zielgenauigkeit, 0 Jahre Verzug) von Kostenmiete-Genossenschaften (10–15 Jahre Bauanlauf, 40% Mitnahmeeffekt, 35% kantonale Opportunitätskosten) samt 2027–2030 Bauzeit-Warnung und direkter Tab-1/2-Anbindung.',
        '6-Kohorten-Matrix & Migration: Gliedert verdrängte Haushalte in 6 gewichtete Kohorten (Summe = 1,00) und migriert alte portableBvgCoop: true-Links automatisch auf autoArt46: true, coordMode: prorated und subjektBudget: 0,8.',
      ],
      it: [
        'Base legale svizzera 2027: cifre ufficiali dal 1° gen. 2027 in constants_2027.json (soglia d’entrata LPP CHF 23’040; deduzione di coordinamento CHF 26’880; interesse min. 2,0%; massimali pigione PC CHF 19’260 / 18’600 / 16’980; AVS max CHF 33’280).',
        'Controlli LPP mirati: aggregazione automatica art. 46 multi-impiego (15% opt-in vs. 95% auto), formula di coordinamento a 3 opzioni (fissa, pro rata, 20%) e accrediti LPP AD/riqualificazione (0%–10%) con opzione azionaria 4,5% sul libero passaggio.',
        'Realismo scudo abitativo (Subjekt vs. Objekt): separa il sostegno diretto all’affitto (efficienza 95%, ritardo 0 anni) dalle cooperative (avvio 10–15 anni, 40% dispersione, 35% costo opportunità cantonale), con avviso ritardo 2027–2030 e flusso diretto nelle schede 1 e 2.',
        'Motore a 6 coorti & migrazione: suddivide i nuclei familiari in 6 coorti ponderate (somma = 1,00) e migra automaticamente i vecchi link portableBvgCoop: true in autoArt46: true, coordMode: prorated e subjektBudget: 0,8.',
      ],
      rm: [
        'Basa legala svizra 2027: cifras uffizialas dal 1. da schaner 2027 en constants_2027.json (limita d’entrada LPP CHF 23’040; deducziun da coordinaziun CHF 26’880; tschains min. 2,0%; maximas da tschains PC CHF 19’260 / 18’600 / 16’980; AVS max CHF 33’280).',
        'Levers LPP precis: aggregaziun automatica art. 46 pliras plazzas (15% facultativ vs. 95% auto), furmla da coordinaziun a 3 modas (pauschal, pro rata, 20%) e credits LPP AD/requalificaziun (0%–10%) cun opziun d’aczias 4,5% sin libra cunvegnientscha.',
        'Realissem dal scut d’abitar (Subjekt vs. Objekt): separa il sustegn direct al tschains (effizienza 95%, retard 0 onns) da las cooperativas (10–15 onns construcziun, 40% sperdita, 35% custs d’opportunitad chantunals), cun avis 2027–2030 e colliaziun directa en Tabs 1 e 2.',
        'Matritga da 6 cohortas & migraziun: repartescha las chasadas en 6 cohortas ponderadas (summa = 1,00) e migrescha automaticamain vegls links portableBvgCoop: true sin autoArt46: true, coordMode: prorated e subjektBudget: 0,8.',
      ],
    },
  },
  {
    version: 'v1.1.1',
    date: '2026-12-20',
    status: 'released',
    title: {
      en: 'Full Build Diary, 12-Part Journalistic Series & Tab 1 Onboarding',
      fr: 'Journal de bord complet, série journalistique en 12 volets & accueil Onglet 1',
      de: 'Vollständiges Bautagebuch, 12-teilige Artikelserie & Tab-1-Schnelleinstieg',
      it: 'Diario di sviluppo completo, serie giornalistica in 12 parti & guida Scheda 1',
      rm: 'Diari da svilup cumplet, seria schurnalistica en 12 parts & accoglientscha Tab 1',
    },
    summary: {
      en: 'Adds all 7 dated build-diary entries, the complete 12-part Swiss AI Transition journalistic series with 17 infographics, a dismissible 60-second tour banner on Tab 1, and expanded 8-route QA coverage.',
      fr: 'Ajoute les 7 entrées du journal de bord, la série journalistique complète en 12 volets avec 17 infographies, une bannière de visite guidée en 60 secondes sur l’Onglet 1 et un audit QA étendu aux 8 routes.',
      de: 'Ergänzt alle 7 Bautagebuch-Einträge, die 12-teilige Artikelserie mit 17 Infografiken, ein ausblendbares 60-Sekunden-Tour-Banner in Tab 1 und erweiterte QA-Prüfungen für alle 8 Routen.',
      it: 'Aggiunge tutte le 7 voci del diario di sviluppo, la serie giornalistica completa in 12 parti con 17 infografiche, un banner di tour guidato in 60 secondi nella Scheda 1 e copertura QA su 8 rotte.',
      rm: 'Agiunta tut las 7 endataziuns dal diari da svilup, la seria schurnalistica cumpletta en 12 parts cun 17 infograficas, in banner da tur da 60 secundas sin Tab 1 e controlla QA per tut las 8 rutas.',
    },
    highlights: {
      en: [
        '7 dated Build Diary entries (Dec 14–20, 2026) and 12-part Journalistic Series (Overview, Parts 1–10, and 4-Part Epilogue) loaded via code-split diaryContent/*.ts modules.',
        '17 extracted infographic PNGs (diary/assets/en/fig-*.png) with lazy image loading, Markdown tables, blockquotes, and verified primary-source badges.',
        'Dismissible "60-second tour" onboarding strip on Tab 1 (Money Flows) linking directly to /guide.',
        'Expanded full-qa-audit skill covering /, /simulator, /guide, /diary, /diary/*, /releases, /feedback, and /architecture at 1280×800 and 390×844 across EN/FR/DE/IT/RM.',
      ],
      fr: [
        '7 entrées datées du journal de bord (14–20 déc. 2026) et série journalistique en 12 volets (Présentation, Volets 1–10 et Épilogue en 4 parties) chargés à la demande via diaryContent/*.ts.',
        '17 infographies PNG extraites (diary/assets/en/fig-*.png) avec chargement paresseux, tableaux Markdown, citations et badges de sources primaires vérifiées.',
        'Bandeau d’accueil « Visite guidée en 60 secondes » masquable sur l’Onglet 1 (Flux financiers) pointant vers /guide.',
        'Compétence full-qa-audit étendue aux 8 routes (/, /simulator, /guide, /diary, /diary/*, /releases, /feedback, /architecture) en 1280×800 et 390×844 dans les 5 langues.',
      ],
      de: [
        '7 datierte Bautagebuch-Einträge (14.–20. Dez. 2026) und 12-teilige Artikelserie (Übersicht, Teile 1–10 und 4-teiliger Epilog) als code-gesplittete diaryContent/*.ts-Module.',
        '17 extrahierte Infografik-PNGs (diary/assets/en/fig-*.png) mit Lazy Loading, Markdown-Tabellen, Zitaten und geprüften Primärquellen-Badges.',
        'Ausblendbare «60-Sekunden-Tour»-Leiste auf Tab 1 (Geldflüsse) mit direktem Link zu /guide.',
        'Erweiterter full-qa-audit-Skill für alle 8 Routen (/, /simulator, /guide, /diary, /diary/*, /releases, /feedback, /architecture) bei 1280×800 und 390×844 in EN/FR/DE/IT/RM.',
      ],
      it: [
        '7 voci datate del diario di sviluppo (14–20 dic. 2026) e serie giornalistica in 12 parti (Panoramica, Parti 1–10 ed Epilogo in 4 parti) caricate tramite moduli code-split diaryContent/*.ts.',
        '17 infografiche PNG estratte (diary/assets/en/fig-*.png) con caricamento lazy, tabelle Markdown, citazioni e badge delle fonti primarie verificate.',
        'Barra introduttiva «Tour in 60 secondi» richiudibile nella Scheda 1 (Flussi finanziari) con collegamento diretto a /guide.',
        'Skill full-qa-audit aggiornato per coprire tutte le 8 rotte (/, /simulator, /guide, /diary, /diary/*, /releases, /feedback, /architecture) a 1280×800 e 390×844 nelle 5 lingue.',
      ],
      rm: [
        '7 endataziuns datadas dal diari da svilup (14–20 dec. 2026) e seria schurnalistica en 12 parts (Survista, Parts 1–10 ed Epilog en 4 parts) chargiadas via moduls diaryContent/*.ts.',
        '17 infograficas PNG extratgas (diary/assets/en/fig-*.png) cun chargiament lazy, tabellas Markdown, citats e badges da funtaunas primaras verifitgadas.',
        'Bindel introductiv «Tur da 60 secundas» che sa lascha serrar sin Tab 1 (Flus finanzials) cun colliaziun directa a /guide.',
        'Skill full-qa-audit schlargià per tut las 8 rutas (/, /simulator, /guide, /diary, /diary/*, /releases, /feedback, /architecture) en 1280×800 e 390×844 en tut las 5 linguas.',
      ],
    },
  },
  {
    version: 'v1.1.0',
    date: '2026-12-20',
    status: 'released',
    title: {
      en: 'Architecture Blueprint, Multi-Page Site Shell & Workers Builds',
      fr: 'Plan d’architecture, portail multi-pages & Cloudflare Workers Builds',
      de: 'Architektur-Bauplan, mehrseitiges Portal & Cloudflare Workers Builds',
      it: 'Blueprint architetturale, portale multipagina & Cloudflare Workers Builds',
      rm: 'Plan d’architectura, portal cun pliras paginas & Cloudflare Workers Builds',
    },
    summary: {
      en: 'Introduces the interactive /architecture page with 5 live Mermaid diagrams, modular contributor documentation, the multi-page civic site shell, and unified Cloudflare Workers Builds hosting.',
      fr: 'Introduit la page interactive /architecture avec 5 diagrammes Mermaid en direct, la documentation modulaire pour contributeurs, le portail multi-pages et l’hébergement unifié Cloudflare Workers Builds.',
      de: 'Führt die interaktive Seite /architecture mit 5 Live-Mermaid-Diagrammen, modularer Entwicklerdokumentation, dem mehrseitigen Webportal und Cloudflare Workers Builds ein.',
      it: 'Introduce la pagina interattiva /architecture con 5 diagrammi Mermaid dal vivo, documentazione modulare per contributori, portale multipagina e hosting Cloudflare Workers Builds.',
      rm: 'Introducescha la pagina interactiva /architecture cun 5 diagrams Mermaid dal viv, documentaziun modulara per sviluppaders, il portal cun pliras paginas e Cloudflare Workers Builds.',
    },
    highlights: {
      en: [
        'Interactive /architecture page rendering 5 single-source Mermaid diagrams (docs/diagrams/*.mmd) with View Source, Copy Mermaid, #FFFFFF SVG export, and downloadable docs/architecture.json.',
        'Modular contributor & fork blueprint in docs/ (ARCHITECTURE.md, FUNCTIONAL_SPEC.md, TECH_STACK.md, CONTRIBUTING.md) detailing every mathematical invariant and extension recipe.',
        'Multi-page site shell: dedicated Landing (/), First-Time User Guide (/guide), Build Diary & Journalistic Series (/diary), Release Notes (/releases), and zero-tracker Community Feedback (/feedback).',
        'Cloudflare Workers Builds deployment (wrangler.jsonc + worker/index.ts + ASSETS SPA binding + POST /api/feedback) with DuckDB-WASM and Mermaid strictly isolated from the main bundle.',
      ],
      fr: [
        'Page interactive /architecture affichant 5 diagrammes Mermaid à source unique (docs/diagrams/*.mmd) avec vue source, copie Mermaid, export SVG #FFFFFF et téléchargement de docs/architecture.json.',
        'Documentation modulaire dans docs/ (ARCHITECTURE.md, FUNCTIONAL_SPEC.md, TECH_STACK.md, CONTRIBUTING.md) détaillant les invariants mathématiques et les recettes d’extension.',
        'Portail multi-pages : Accueil (/), Guide d’utilisation (/guide), Journal de bord (/diary), Versions (/releases) et Retours citoyens sans traceur (/feedback).',
        'Déploiement Cloudflare Workers Builds (wrangler.jsonc + worker/index.ts + ASSETS + POST /api/feedback) avec DuckDB-WASM et Mermaid strictement isolés du bundle principal.',
      ],
      de: [
        'Interaktive Seite /architecture mit 5 Single-Source-Mermaid-Diagrammen (docs/diagrams/*.mmd), Quelltext-Ansicht, Kopierfunktion, #FFFFFF-SVG-Export und docs/architecture.json.',
        'Modulare Entwicklerdokumentation in docs/ (ARCHITECTURE.md, FUNCTIONAL_SPEC.md, TECH_STACK.md, CONTRIBUTING.md) mit allen mathematischen Invarianten und Erweiterungsanleitungen.',
        'Mehrseitiges Webportal: Startseite (/), Benutzerhandbuch (/guide), Bautagebuch (/diary), Versionen (/releases) und datenschutzfreundliches Feedback (/feedback).',
        'Cloudflare Workers Builds Deployment (wrangler.jsonc + worker/index.ts + ASSETS + POST /api/feedback) mit strikter Trennung von DuckDB-WASM und Mermaid vom Haupt-Bundle.',
      ],
      it: [
        'Pagina interattiva /architecture con 5 diagrammi Mermaid a sorgente unica (docs/diagrams/*.mmd), vista sorgente, copia Mermaid, export SVG #FFFFFF e download di docs/architecture.json.',
        'Documentazione modulare in docs/ (ARCHITECTURE.md, FUNCTIONAL_SPEC.md, TECH_STACK.md, CONTRIBUTING.md) con tutte le invarianti matematiche e guide di estensione.',
        'Portale multipagina: Pagina iniziale (/), Guida utente (/guide), Diario di sviluppo (/diary), Versioni (/releases) e Segnalazioni senza tracciamento (/feedback).',
        'Distribuzione Cloudflare Workers Builds (wrangler.jsonc + worker/index.ts + ASSETS + POST /api/feedback) con DuckDB-WASM e Mermaid isolati dal bundle principale.',
      ],
      rm: [
        'Pagina interactiva /architecture cun 5 diagrams Mermaid ord ina suletta funtauna (docs/diagrams/*.mmd), vista da funtauna, copiar Mermaid, export SVG #FFFFFF e docs/architecture.json.',
        'Documentaziun modulara en docs/ (ARCHITECTURE.md, FUNCTIONAL_SPEC.md, TECH_STACK.md, CONTRIBUTING.md) cun tut las invariantas matematicas e recepts d’extensiun.',
        'Portal cun pliras paginas: Pagina principala (/), Manual d’utilisaziun (/guide), Diari da svilup (/diary), Versiuns (/releases) e Resuns senza trackers (/feedback).',
        'Deployment Cloudflare Workers Builds (wrangler.jsonc + worker/index.ts + ASSETS + POST /api/feedback) cun DuckDB-WASM e Mermaid isolads dal bundle principal.',
      ],
    },
  },
  {
    version: 'v1.0.0',
    date: '2026-04-12',
    status: 'released',
    title: {
      en: 'Initial Public Release — 5-Tab Simulator & Open BI Lineage',
      fr: 'Première version publique — Simulateur à 5 onglets et traçabilité BI ouverte',
      de: 'Erste öffentliche Version — 5-Tab-Simulator & offene BI-Datenherkunft',
      it: 'Prima versione pubblica — Simulatore a 5 schede e tracciabilità BI aperta',
      rm: 'Emprima versiun publica — Simulatur cun 5 tabs & derivanza BI averta',
    },
    summary: {
      en: 'First open release of the Helvetic Pact Simulator covering 2025–2035 Swiss social protection flows, 2nd-pillar dynamics, healthcare workforce stress tests, and 5-language localization.',
      fr: 'Première version ouverte du Simulateur du Pacte Helvétique couvrant les flux de protection sociale suisses 2025–2035, le 2e pilier, la main-d’œuvre de santé et cinq langues.',
      de: 'Erste offene Version des Helvetic Pact Simulators für die Schweizer Sozialschutzflüsse 2025–2035, 2. Säule, Gesundheitspersonal-Stresstests und 5-Sprachen-Lokalisierung.',
      it: 'Prima versione aperta dell’Helvetic Pact Simulator sui flussi della protezione sociale svizzera 2025–2035, 2° pilastro, personale sanitario e localizzazione in 5 lingue.',
      rm: 'Emprima versiun averta dal Helvetic Pact Simulator davart ils flus da protecziun sociala svizzers 2025–2035, la 2. pitga, il persunal da sanadad e tschintg linguas.',
    },
    highlights: {
      en: [
        'Tab 1–5 interactive workspace: Money Flows Sankey (223.7–305.5 CHF Bn baseline), 10-Year Trajectory & 4-Year Stress Test, Citizen Impact Lab, Policy & BI Studio, and Sources & Lineage.',
        'Four built-in scenarios: Baseline 2025–2035, AI High-Disruption, plus citizen-proposed Five-Pillar Rebalancing and Helvetic Pact 2.0.',
        'Stateless #s=... URL scenario sharing, JSON import/export, ECharts PNG/SVG export, and lazy-loaded DuckDB-WASM SQL & Parquet export.',
        'Full 5-language Swiss localization (en-CH, fr-CH, de-CH, it-CH, rm-CH) under MIT (code) and CC BY 4.0 (data) licenses.',
      ],
      fr: [
        'Espace de travail interactif en 5 onglets : Flux financiers Sankey (base 223,7–305,5 Mia CHF), Trajectoire 10 ans, Labo d’impact citoyen, Studio Politique & BI, et Sources & traçabilité.',
        'Quatre scénarios intégrés : Référence 2025–2035, Forte disruption IA, et propositions citoyennes Rééquilibrage à 5 piliers et Pacte Helvétique 2.0.',
        'Partage d’URL #s=..., import/export JSON, export PNG/SVG ECharts et export SQL/Parquet DuckDB-WASM chargé à la demande.',
        'Localisation suisse complète en 5 langues (en-CH, fr-CH, de-CH, it-CH, rm-CH) sous licences MIT (code) et CC BY 4.0 (données).',
      ],
      de: [
        'Interaktiver 5-Tab-Arbeitsbereich: Geldflüsse-Sankey (Basis 223,7–305,5 Mrd. CHF), 10-Jahres-Verlauf & Stresstest, Bürger-Impact-Labor, Politik- & BI-Studio sowie Quellen & Herkunft.',
        'Vier integrierte Szenarien: Basis 2025–2035, Hohe KI-Disruption sowie die Bürgervorschläge Fünf-Säulen-Neuausrichtung und Helvetischer Pakt 2.0.',
        'Zustandsloses #s=... URL-Sharing, JSON-Import/Export, ECharts-PNG/SVG-Export und lazy geladenes DuckDB-WASM für SQL & Parquet.',
        'Vollständige 5-Sprachen-Lokalisierung (en-CH, fr-CH, de-CH, it-CH, rm-CH) unter MIT- (Code) und CC BY 4.0-Lizenz (Daten).',
      ],
      it: [
        'Spazio di lavoro interattivo a 5 schede: Flussi finanziari Sankey (base 223,7–305,5 Mia CHF), Traiettoria 10 anni, Laboratorio impatto cittadini, Studio Politica & BI e Fonti & tracciabilità.',
        'Quattro scenari integrati: Base 2025–2035, Forte interruzione IA, più le proposte cittadine Riequilibrio a 5 pilastri e Patto Elvetico 2.0.',
        'Condivisione URL #s=..., import/export JSON, export PNG/SVG ECharts ed export SQL/Parquet DuckDB-WASM caricato su richiesta.',
        'Localizzazione svizzera completa in 5 lingue (en-CH, fr-CH, de-CH, it-CH, rm-CH) con licenze MIT (codice) e CC BY 4.0 (dati).',
      ],
      rm: [
        'Spazi da lavur interactiv cun 5 tabs: Flus finanzials Sankey (basa 223,7–305,5 Mia CHF), Curs da 10 onns, Lab dals burgais, Politica & BI e Funtaunas & derivanza.',
        'Quatter scenaris integrads: Basa 2025–2035, Fermanza dad IA auta, sco er las propostas da burgais Reorientaziun a 5 pitgas e Pact Helvetic 2.0.',
        'Cundivisiun da links #s=..., import/export JSON, export PNG/SVG ECharts ed export SQL/Parquet DuckDB-WASM chargià sin dumonda.',
        'Localisaziun svizra cumpletta en 5 linguas (en-CH, fr-CH, de-CH, it-CH, rm-CH) sut licenzas MIT (code) e CC BY 4.0 (datas).',
      ],
    },
  },
];
