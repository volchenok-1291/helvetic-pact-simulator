import { describe, expect, it } from 'vitest';
import { DIARY_ENTRIES, loadDiaryArticleBody } from '../diary';
import type { DiaryContentBlock } from '../diaryMarkdown';
import { VERIFIED_SOURCES } from '../sources';

const BUILD_SLUGS = [
  'entry-01-shrinking-tax-base',
  'entry-02-labor-market-and-insurance',
  'entry-03-sovereign-ai-and-pact-1',
  'entry-04-stress-testing-pact-2',
  'entry-05-why-build-an-open-source-simulator',
  'entry-06-designing-an-app-for-the-people',
  'entry-07-sovereignty-and-launch',
];

const JOURNALISTIC_SLUGS = [
  'series-00-overview',
  'series-01-two-speed-labor',
  'series-02-fiscal-scissors-and-bvg',
  'series-03-why-taxing-robots-fails',
  'series-04-nursing-fallacy',
  'series-05-ai-that-saves-backs',
  'series-06-humanoids-vs-real-robots',
  'series-07-the-real-prize',
  'series-08-2027-swiss-playbook',
  'series-09-sovereign-alpine-cloud',
  'series-10-sovereign-ai-tax-math',
  'series-11-epilogue-helvetic-pact',
];

const EXPECTED_FIGURE_BASENAMES = [
  'fig-1-1',
  'fig-2-1',
  'fig-2-2',
  'fig-3-1',
  'fig-4-1',
  'fig-4-2',
  'fig-5-1',
  'fig-5-2',
  'fig-6-1',
  'fig-6-2',
  'fig-6-3',
  'fig-7-1',
  'fig-8-1',
  'fig-9-1',
  'fig-10-1',
  'fig-e-1',
  'fig-e-2',
];

describe('Diary & Journalistic Series Metadata and Content', () => {
  it('registers all 7 build-diary and 12 journalistic entries with 5-language metadata', () => {
    const bySlug = new Map(DIARY_ENTRIES.map((e) => [e.slug, e]));
    for (const slug of BUILD_SLUGS) {
      const entry = bySlug.get(slug);
      expect(entry, `Missing build-diary slug: ${slug}`).toBeDefined();
      expect(entry?.series).toBe('build-diary');
      expect(entry?.publishedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      for (const lang of ['en', 'fr', 'de', 'it', 'rm'] as const) {
        expect(entry?.title[lang].trim().length).toBeGreaterThan(0);
        expect(entry?.summary[lang].trim().length).toBeGreaterThan(0);
      }
    }

    for (const slug of JOURNALISTIC_SLUGS) {
      const entry = bySlug.get(slug);
      expect(entry, `Missing journalistic slug: ${slug}`).toBeDefined();
      expect(entry?.series).toBe('journalistic');
      expect(entry?.publishedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      for (const lang of ['en', 'fr', 'de', 'it', 'rm'] as const) {
        expect(entry?.title[lang].trim().length).toBeGreaterThan(0);
        expect(entry?.summary[lang].trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('references only verified source IDs from sources.ts', () => {
    const validIds = new Set(VERIFIED_SOURCES.map((s) => s.id));
    for (const entry of DIARY_ENTRIES) {
      for (const id of entry.sourceIds ?? []) {
        expect(validIds.has(id), `Unverified sourceId "${id}" in ${entry.slug}`).toBe(true);
      }
    }
  });

  it('loads non-empty English body and resolves all 17 infographic figures', async () => {
    const figureSrcs: string[] = [];

    for (const entry of DIARY_ENTRIES) {
      const body = await loadDiaryArticleBody(entry.slug, 'en');
      expect(body, `Failed to load body for ${entry.slug}`).not.toBeNull();
      expect(body!.sections.length).toBeGreaterThan(0);
      expect(
        body!.lead.trim().length +
          body!.sections.reduce(
            (acc, s) => acc + s.paragraphs.length + (s.blocks?.length ?? 0),
            0,
          ),
      ).toBeGreaterThan(0);

      for (const sec of body!.sections) {
        for (const block of sec.blocks ?? []) {
          if (block.type === 'figure') {
            expect((block as Extract<DiaryContentBlock, { type: 'figure' }>).src.length).toBeGreaterThan(0);
            figureSrcs.push(block.src);
          }
        }
      }
    }

    expect(figureSrcs.length).toBe(17);
    for (const base of EXPECTED_FIGURE_BASENAMES) {
      expect(
        figureSrcs.some((src) => src.includes(base)),
        `Missing resolved infographic asset for ${base}`,
      ).toBe(true);
    }
  });
});
