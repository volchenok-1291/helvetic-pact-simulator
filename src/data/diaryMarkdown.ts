import type { DiaryArticleBody, DiaryArticleSection } from './diary';

const DIARY_ASSET_URLS: Record<string, string> = import.meta.glob(
  '../../diary/assets/en/*.png',
  { eager: true, import: 'default' },
);

export type DiaryContentBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'subheading'; text: string }
  | { type: 'list'; ordered: boolean; items: string[] }
  | { type: 'blockquote'; lines: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'figure'; alt: string; src: string };

export function resolveDiaryAssetUrl(relativePath: string): string | null {
  const clean = relativePath.trim();
  const basename = clean.split('/').pop() ?? '';
  if (!basename) return null;
  const key = `../../diary/assets/en/${basename}`;
  return DIARY_ASSET_URLS[key] ?? null;
}

function splitTableRow(rowLine: string): string[] {
  const trimmed = rowLine.trim().replace(/^\|/, '').replace(/\|$/, '');
  const cells: string[] = [];
  let current = '';
  for (let i = 0; i < trimmed.length; i += 1) {
    if (trimmed[i] === '\\' && trimmed[i + 1] === '|') {
      current += '|';
      i += 1;
    } else if (trimmed[i] === '|') {
      cells.push(current.trim());
      current = '';
    } else {
      current += trimmed[i];
    }
  }
  cells.push(current.trim());
  return cells;
}

function isTableSeparator(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed.startsWith('|') || !trimmed.endsWith('|')) return false;
  const cells = splitTableRow(trimmed);
  return cells.length > 0 && cells.every((c) => /^:?-{2,}:?$/.test(c));
}

function parseBlocks(lines: string[]): DiaryContentBlock[] {
  const blocks: DiaryContentBlock[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (trimmed === '') {
      i += 1;
      continue;
    }

    // Subheading (### or ####)
    const subMatch = trimmed.match(/^#{3,4}\s+(.+)$/);
    if (subMatch) {
      blocks.push({ type: 'subheading', text: subMatch[1].trim() });
      i += 1;
      continue;
    }

    // Figure (![alt](path))
    const figMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (figMatch) {
      const resolved = resolveDiaryAssetUrl(figMatch[2]);
      if (resolved) {
        blocks.push({ type: 'figure', alt: figMatch[1].trim(), src: resolved });
      }
      i += 1;
      continue;
    }

    // Table
    if (
      trimmed.startsWith('|') &&
      trimmed.endsWith('|') &&
      i + 1 < lines.length &&
      isTableSeparator(lines[i + 1])
    ) {
      const headers = splitTableRow(trimmed);
      i += 2; // skip header & separator
      const rows: string[][] = [];
      while (i < lines.length) {
        const r = lines[i].trim();
        if (!r.startsWith('|') || !r.endsWith('|')) break;
        rows.push(splitTableRow(r));
        i += 1;
      }
      blocks.push({ type: 'table', headers, rows });
      continue;
    }

    // Blockquote
    if (trimmed.startsWith('>')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        const stripped = lines[i].trim().replace(/^>\s?/, '');
        if (stripped !== '') {
          quoteLines.push(stripped);
        }
        i += 1;
      }
      if (quoteLines.length > 0) {
        blocks.push({ type: 'blockquote', lines: quoteLines });
      }
      continue;
    }

    // Bullet or numbered list
    const bulletMatch = line.match(/^\s*([*-])\s+(.+)$/);
    const orderedMatch = line.match(/^\s*(\d+)\.\s+(.+)$/);
    if (bulletMatch || orderedMatch) {
      const ordered = Boolean(orderedMatch);
      const items: string[] = [];
      while (i < lines.length) {
        const cur = lines[i];
        const bm = cur.match(/^([*-])\s+(.+)$/);
        const om = cur.match(/^(\d+)\.\s+(.+)$/);
        const subItem = cur.match(/^\s{2,}(?:[*-]|\d+\.)\s+(.+)$/);
        if (subItem && items.length > 0) {
          items[items.length - 1] += ` — ${subItem[1].trim()}`;
          i += 1;
        } else if ((!ordered && bm) || (ordered && om)) {
          items.push((bm ? bm[2] : om![2]).trim());
          i += 1;
        } else {
          break;
        }
      }
      blocks.push({ type: 'list', ordered, items });
      continue;
    }

    // Paragraph (single or consecutive non-special lines)
    const paraLines: string[] = [trimmed];
    i += 1;
    while (i < lines.length) {
      const next = lines[i];
      const nextTrimmed = next.trim();
      if (
        nextTrimmed === '' ||
        /^#{2,4}\s+/.test(nextTrimmed) ||
        /^!\[([^\]]*)\]\(([^)]+)\)$/.test(nextTrimmed) ||
        nextTrimmed.startsWith('>') ||
        (nextTrimmed.startsWith('|') && nextTrimmed.endsWith('|')) ||
        /^\s*(?:[*-]|\d+\.)\s+/.test(next)
      ) {
        break;
      }
      paraLines.push(nextTrimmed);
      i += 1;
    }
    blocks.push({ type: 'paragraph', text: paraLines.join(' ') });
  }

  return blocks;
}

function blocksToParagraphs(blocks: DiaryContentBlock[]): string[] {
  return blocks
    .filter((b): b is Extract<DiaryContentBlock, { type: 'paragraph' }> => b.type === 'paragraph')
    .map((b) => b.text);
}

export function parseDiaryMarkdown(raw: string): DiaryArticleBody {
  const withoutFrontmatter = raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '');
  const lines = withoutFrontmatter.split(/\r?\n/);

  let cursor = 0;
  while (cursor < lines.length && lines[cursor].trim() === '') cursor += 1;
  if (cursor < lines.length && lines[cursor].startsWith('# ')) {
    cursor += 1;
  }
  while (cursor < lines.length && lines[cursor].trim() === '') cursor += 1;

  let kicker: string | undefined;
  if (cursor < lines.length) {
    const kickerMatch = lines[cursor]
      .trim()
      .match(/^\*((?:THE SWISS AI TRANSITION|LA TRANSITION IA SUISSE|DER SCHWEIZER KI-WANDEL|LA TRANSIZIONE IA SVIZZERA)[^*]+)\*$/i);
    if (kickerMatch) {
      kicker = kickerMatch[1].trim();
      cursor += 1;
    }
  }

  // Collect lines up to the first ## heading
  const introLines: string[] = [];
  while (cursor < lines.length && !lines[cursor].startsWith('## ')) {
    introLines.push(lines[cursor]);
    cursor += 1;
  }

  const introBlocks = parseBlocks(introLines);
  let lead = '';
  const leadIdx = introBlocks.findIndex((b) => b.type === 'paragraph');
  if (leadIdx !== -1) {
    const leadBlock = introBlocks[leadIdx];
    if (leadBlock.type === 'paragraph') {
      lead = leadBlock.text;
    }
    introBlocks.splice(leadIdx, 1);
  }

  const sections: DiaryArticleSection[] = [];
  if (introBlocks.length > 0) {
    sections.push({
      heading: '',
      paragraphs: blocksToParagraphs(introBlocks),
      blocks: introBlocks,
    });
  }

  // Parse each ## section
  while (cursor < lines.length) {
    if (!lines[cursor].startsWith('## ')) {
      cursor += 1;
      continue;
    }
    const heading = lines[cursor].slice(3).trim();
    cursor += 1;
    const secLines: string[] = [];
    while (cursor < lines.length && !lines[cursor].startsWith('## ')) {
      secLines.push(lines[cursor]);
      cursor += 1;
    }
    const secBlocks = parseBlocks(secLines);
    sections.push({
      heading,
      paragraphs: blocksToParagraphs(secBlocks),
      blocks: secBlocks,
    });
  }

  return {
    ...(kicker ? { kicker } : {}),
    lead,
    sections,
  };
}
