import type { SupportedLang } from '../../i18n';
import type { DiaryArticleBody } from '../diary';

const content: Record<SupportedLang, DiaryArticleBody> = {
  en: {
    lead: 'Credible civic simulation requires more than charts: every baseline parameter must trace back to an official Swiss institution and survive automated checks across all five languages.',
    sections: [
      {
        heading: '1. Verifiable Institutional Sources',
        paragraphs: [
          'Every flow node and statutory threshold in the simulator links to primary publications from BSV (Federal Social Insurance Office), BFS (Federal Statistical Office), BAG (Federal Office of Public Health), and OAK BV (Occupational Pension Supervisory Commission).',
          'Citizen-proposed scenarios such as Five-Pillar Rebalancing and Helvetic Pact 2.0 are explicitly badged as illustrative proposals rather than enacted law.',
        ],
      },
      {
        heading: '2. Five-Language Parity & Swiss Terminology',
        paragraphs: [
          'An automated i18n audit checks key parity, placeholder parity, and Swiss acronym rules across English, French, German, Italian, and Rumantsch Grischun before any release is built.',
          'In French and Italian, AI is reserved strictly for Disability Insurance (Assurance-invalidité / Assicurazione invalidità), while IA denotes Artificial Intelligence.',
        ],
      },
    ],
  },
  fr: {
    lead: 'Une simulation civique crédible exige plus que des graphiques : chaque paramètre de référence doit pointer vers une institution suisse officielle et passer des contrôles automatisés dans les cinq langues.',
    sections: [
      {
        heading: '1. Sources institutionnelles vérifiables',
        paragraphs: [
          'Chaque nœud de flux et seuil légal du simulateur renvoie aux publications officielles de l’OFAS, de l’OFS, de l’OFSP et de la CHS PP.',
          'Les scénarios citoyens tels que le Rééquilibrage à cinq piliers et le Pacte Helvétique 2.0 sont clairement identifiés comme des propositions illustratives et non comme du droit en vigueur.',
        ],
      },
      {
        heading: '2. Parité en cinq langues et terminologie suisse',
        paragraphs: [
          'Un audit i18n automatisé vérifie la parité des clés, des variables et des acronymes officiels entre l’anglais, le français, l’allemand, l’italien et le rumantsch grischun avant chaque compilation.',
          'En français et en italien, le sigle AI désigne exclusivement l’Assurance-invalidité, tandis qu’IA désigne l’Intelligence artificielle.',
        ],
      },
    ],
  },
  de: {
    lead: 'Eine glaubwürdige Politiksimulation braucht mehr als Diagramme: Jeder Basiswert muss auf eine offizielle Schweizer Institution rückführbar sein und automatisierte Prüfungen in allen fünf Sprachen bestehen.',
    sections: [
      {
        heading: '1. Nachprüfbare institutionelle Quellen',
        paragraphs: [
          'Jeder Flussknoten und gesetzliche Schwellenwert verweist direkt auf Primärquellen von BSV, BFS, BAG und OAK BV.',
          'Bürgervorschläge wie die Fünf-Säulen-Neuausrichtung und der Helvetische Pakt 2.0 sind ausdrücklich als illustrative Diskussionsgrundlagen und nicht als geltendes Recht gekennzeichnet.',
        ],
      },
      {
        heading: '2. Fünfsprachige Parität & Schweizer Fachterminologie',
        paragraphs: [
          'Ein automatisiertes i18n-Audit prüft vor jedem Build die Schlüssel- und Platzhalterparität sowie offizielle Schweizer Abkürzungen über Englisch, Französisch, Deutsch, Italienisch und Rumantsch Grischun.',
          'Zahlenformate nutzen explizite Schweizer Locales mit CHF als verankerter Währung.',
        ],
      },
    ],
  },
  it: {
    lead: 'Una simulazione civica credibile richiede più di semplici grafici: ogni parametro di base deve risalire a un’istituzione svizzera ufficiale e superare controlli automatici in tutte e cinque le lingue.',
    sections: [
      {
        heading: '1. Fonti istituzionali verificabili',
        paragraphs: [
          'Ogni nodo di flusso e soglia legale rinvia alle pubblicazioni primarie di UFAS, UST, UFSP e CAV PP.',
          'Gli scenari proposti dai cittadini, come il Riequilibrio a cinque pilastri e il Patto Elvetico 2.0, sono contrassegnati chiaramente come proposte illustrative e non come leggi vigenti.',
        ],
      },
      {
        heading: '2. Parità in cinque lingue e terminologia svizzera',
        paragraphs: [
          'Un audit i18n automatizzato verifica la parità delle chiavi, dei segnaposto e delle sigle svizzere tra inglese, francese, tedesco, italiano e romancio grigionese prima di ogni build.',
          'In italiano e francese, AI indica esclusivamente l’Assicurazione invalidità, mentre IA indica l’Intelligenza artificiale.',
        ],
      },
    ],
  },
  rm: {
    lead: 'Ina simulaziun civica credibla dovra dapli che graficas: mintga parameter da basa sto pudair vegnir manà enavos tar ina instituziun svizra uffiziala e passar controllas automaticas en tut las tschintg linguas.',
    sections: [
      {
        heading: '1. Funtaunas instituziunalas verifitgablas',
        paragraphs: [
          'Mintga nuf da flus e limita legala renviescha directamain a las publicaziuns da l’UFAS, da l’UST, da l’UFSP e da la CAV PP.',
          'Scenaris proponids da burgais sco la Reorientaziun a tschintg pitgas ed il Pact Helvetic 2.0 èn marcads cleramain sco propostas illustrativas e betg sco dretg vertent.',
        ],
      },
      {
        heading: '2. Paritad en tschintg linguas & terminologia svizra',
        paragraphs: [
          'In audit i18n automatisà controllescha avant mintga build la paritad da las clavs e dals segnaplazs tranter englais, franzos, tudestg, talian e rumantsch grischun.',
          'Formulars da cifras dovran las normas svizras cun CHF sco valuta fixa.',
        ],
      },
    ],
  },
};

export default content;
