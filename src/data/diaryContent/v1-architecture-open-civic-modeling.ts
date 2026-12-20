import type { SupportedLang } from '../../i18n';
import type { DiaryArticleBody } from '../diary';

const content: Record<SupportedLang, DiaryArticleBody> = {
  en: {
    lead: 'When modeling Switzerland’s 223.7–305.5 CHF Bn social protection system from 2025 to 2035, every design decision had to serve public verifiability and zero-friction accessibility.',
    sections: [
      {
        heading: '1. Pure-TypeScript Simulation Core',
        paragraphs: [
          'All accounting identities, Sankey node balances, and 4-year stress-test equations live in pure TypeScript modules with zero React dependencies. Every preset and custom lever adjustment runs deterministically in the browser and is tested against Vitest mathematical invariants.',
          'Separating the engine from the UI means citizens, journalists, and researchers can inspect the exact formulas or export reproducible scenario links without trusting a black-box backend.',
        ],
      },
      {
        heading: '2. Lazy-Loaded DuckDB-WASM for BI Exports',
        paragraphs: [
          'To keep the initial page load fast even on mobile connections, DuckDB-WASM is never bundled in the main entry chunk. It is dynamically loaded inside a dedicated Web Worker only when a visitor opens the SQL Explorer or requests a Parquet export.',
          'For external BI tools such as Metabase or Superset, the exact same dataset schema syncs cleanly to Neon PostgreSQL via Git-tracked migrations.',
        ],
      },
    ],
  },
  fr: {
    lead: 'Pour modéliser les 223,7 à 305,5 Mia CHF du système suisse de protection sociale entre 2025 et 2035, chaque choix technique devait privilégier la vérifiabilité publique et l’accessibilité sans friction.',
    sections: [
      {
        heading: '1. Noyau de simulation en TypeScript pur',
        paragraphs: [
          'Toutes les identités comptables, les soldes des nœuds Sankey et les équations de test de résistance sur 4 ans résident dans des modules TypeScript purs, sans aucune dépendance React. Chaque scénario prédéfini ou ajustement de levier s’exécute de manière déterministe dans le navigateur et est vérifié par des invariants Vitest.',
          'Cette séparation permet aux citoyens, journalistes et chercheurs d’inspecter les formules exactes ou de partager des liens de scénario reproductibles sans serveur opaque.',
        ],
      },
      {
        heading: '2. DuckDB-WASM chargé à la demande pour la BI',
        paragraphs: [
          'Afin de garantir un chargement initial rapide sur mobile, DuckDB-WASM n’est jamais inclus dans le bundle principal. Il est chargé dynamiquement dans un Web Worker dédié uniquement lorsqu’un utilisateur ouvre l’explorateur SQL ou exporte un fichier Parquet.',
          'Pour les outils BI externes comme Metabase ou Superset, le même schéma de données se synchronise vers Neon PostgreSQL via des migrations versionnées.',
        ],
      },
    ],
  },
  de: {
    lead: 'Bei der Modellierung der 223,7–305,5 Mrd. CHF des Schweizer Sozialschutzsystems (2025–2035) stand jede Architekturentscheidung im Zeichen öffentlicher Nachvollziehbarkeit und schneller Zugänglichkeit.',
    sections: [
      {
        heading: '1. Reiner TypeScript-Simulationskern',
        paragraphs: [
          'Sämtliche Buchhaltungsidentitäten, Sankey-Knotensalden und 4-Jahres-Stresstest-Gleichungen sind in reinen TypeScript-Modulen ohne React-Abhängigkeiten gekapselt. Jedes Szenario läuft deterministisch im Browser und wird über Vitest-Invarianten geprüft.',
          'Durch diese Trennung können Bürgerinnen, Medienschaffende und Forschende jede Formel direkt einsehen und reproduzierbare Szenario-Links teilen.',
        ],
      },
      {
        heading: '2. Lazy-Loading von DuckDB-WASM für BI-Exporte',
        paragraphs: [
          'Damit der erste Seitenaufruf auch mobil schlank bleibt, wird DuckDB-WASM nie in das Haupt-Bundle gepackt. Es wird erst dann in einem eigenen Web Worker geladen, wenn der SQL-Explorer oder ein Parquet-Export aktiv angefordert wird.',
          'Für externe BI-Werkzeuge wie Metabase oder Superset lässt sich dasselbe Schema über versionierte SQL-Migrationen nach Neon PostgreSQL synchronisieren.',
        ],
      },
    ],
  },
  it: {
    lead: 'Nel modellare i 223,7–305,5 Mia CHF della protezione sociale svizzera dal 2025 al 2035, ogni scelta tecnica è stata guidata dalla verificabilità pubblica e dall’accessibilità immediata.',
    sections: [
      {
        heading: '1. Motore di simulazione in TypeScript puro',
        paragraphs: [
          'Tutte le identità contabili, i saldi dei nodi Sankey e le equazioni dello stress-test quadriennale risiedono in moduli TypeScript puri senza dipendenze React. Ogni scenario viene eseguito in modo deterministico nel browser e verificato tramite invarianti Vitest.',
          'Separare il motore dall’interfaccia consente a cittadini, giornalisti e ricercatori di ispezionare le formule esatte e condividere scenari riproducibili.',
        ],
      },
      {
        heading: '2. DuckDB-WASM caricato su richiesta per la BI',
        paragraphs: [
          'Per mantenere leggero il caricamento iniziale anche su rete mobile, DuckDB-WASM non è mai incluso nel bundle principale: viene caricato dinamicamente in un Web Worker dedicato solo all’apertura dell’esploratore SQL o all’esportazione Parquet.',
          'Per strumenti BI esterni come Metabase o Superset, lo stesso schema si sincronizza con Neon PostgreSQL tramite migrazioni tracciate in Git.',
        ],
      },
    ],
  },
  rm: {
    lead: 'Tar la modellaziun dals 223,7–305,5 Mia CHF dal sistem svizzer da protecziun sociala tranter il 2025 ed il 2035 è mintga decisiun tecnica sa drizzada tenor la verifitgabladad publica e l’accessibladad directa.',
    sections: [
      {
        heading: '1. Coc da simulaziun en TypeScript pur',
        paragraphs: [
          'Tuttas identitads da contabilitad, ils saldos dals nufs Sankey e las equaziuns dal test da stress da 4 onns sa chattan en moduls da TypeScript pur senza dependenzas da React. Mintga scenari curra deterministicamain en il navigatur e vegn verifitgà cun invariants Vitest.',
          'Tras questa separaziun pon burgais, schurnalists e perscrutaders examinar las furmlas exactas e cundivider links da scenaris reproducibels.',
        ],
      },
      {
        heading: '2. Chargiar DuckDB-WASM pir sin dumonda per exports BI',
        paragraphs: [
          'Per tegnair svelt l’emprim chargiament er sin apparats mobils na vegn DuckDB-WASM mai integrà en il pachet principal. El vegn chargià dinamicamain en in agen Web Worker pir cura ch’ins avra l’exploratur SQL u dumonda in export Parquet.',
          'Per utensils BI externs sco Metabase u Superset sa lascha il medem schema sincronisar cun Neon PostgreSQL tras migraziuns documentadas.',
        ],
      },
    ],
  },
};

export default content;
