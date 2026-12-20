import type { SupportedLang } from '../i18n';

export type DiarySeries = 'build-diary' | 'journalistic';

export interface DiaryEntryMeta {
  slug: string;
  series: DiarySeries;
  publishedAt: string;
  readingTimeMin: number;
  entryNumber?: number;
  title: Record<SupportedLang, string>;
  summary: Record<SupportedLang, string>;
  tags: string[];
}

export interface DiaryArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface DiaryArticleBody {
  lead: string;
  sections: DiaryArticleSection[];
}

export type DiaryArticleModule = {
  default: Record<SupportedLang, DiaryArticleBody>;
};

export const DIARY_ENTRIES: DiaryEntryMeta[] = [
  {
    slug: 'v1-architecture-open-civic-modeling',
    series: 'build-diary',
    publishedAt: '2026-04-01',
    readingTimeMin: 6,
    entryNumber: 1,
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
    publishedAt: '2026-04-12',
    readingTimeMin: 5,
    entryNumber: 2,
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
];

const ARTICLE_LOADERS: Record<string, () => Promise<DiaryArticleModule>> =
  import.meta.glob<DiaryArticleModule>('./diaryContent/*.ts');

export function getDiaryEntryMeta(slug: string): DiaryEntryMeta | undefined {
  return DIARY_ENTRIES.find((entry) => entry.slug === slug);
}

export async function loadDiaryArticleBody(
  slug: string,
  lang: SupportedLang,
): Promise<DiaryArticleBody | null> {
  const key = `./diaryContent/${slug}.ts`;
  const loader = ARTICLE_LOADERS[key];
  if (!loader) return null;
  const mod = await loader();
  return mod.default[lang] ?? mod.default.en ?? null;
}
