import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = process.cwd();
const LOCALES_DIR = join(ROOT, 'src', 'i18n', 'locales');
const LANGS = ['en', 'fr', 'de', 'it', 'rm'];

const IDENTICAL_ALLOWLIST = new Set([
  'app.title',
  'app.importExport',
  'app.presetsLabel',
  'units.chfBn',
  'tab1.exportPng',
  'tab1.exportSvg',
  'tab1.play',
  'tab1.pause',
  'tab2.baseSuffix',
  'tab3.barQuereinstieg',
  'drawer.institution',
  'nodes.UVG_EO_FamZ',
  'footer.poweredBy',
  'presets.pact_2_0',
  'tab3.horizonShort',
  'tab3.horizonLong',
]);

function flattenObject(obj, prefix = '') {
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      Object.assign(out, flattenObject(v, key));
    } else {
      out[key] = String(v ?? '');
    }
  }
  return out;
}

function extractPlaceholders(str) {
  return Array.from(str.matchAll(/\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g))
    .map((m) => m[1])
    .sort();
}

function walkFiles(dir, exts) {
  const results = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      if (entry === '__tests__' || entry === 'node_modules') continue;
      results.push(...walkFiles(full, exts));
    } else if (exts.some((e) => full.endsWith(e))) {
      results.push(full);
    }
  }
  return results;
}

const localeMaps = {};
for (const lang of LANGS) {
  const raw = JSON.parse(readFileSync(join(LOCALES_DIR, `${lang}.json`), 'utf8'));
  localeMaps[lang] = flattenObject(raw);
}

const enKeys = Object.keys(localeMaps.en);
const findings = {
  keyParity: [],
  placeholders: [],
  untranslatedValues: [],
  frItGlossary: [],
  swissAcronyms: [],
  hardcodedComponentsCharts: [],
  hardcodedData: [],
};

// 1. Key Parity, Empty Values, Untranslated Values, Placeholder Parity
for (const lang of LANGS) {
  const map = localeMaps[lang];
  const keys = Object.keys(map);

  for (const k of enKeys) {
    if (!(k in map)) {
      findings.keyParity.push(`[${lang}] Missing key: ${k}`);
    } else {
      const val = map[k];
      if (val.trim() === '' && !(k === 'footer.romanshNote' && lang !== 'rm')) {
        findings.keyParity.push(`[${lang}] Empty string for key: ${k}`);
      }
      if (lang !== 'en' && !IDENTICAL_ALLOWLIST.has(k) && val === localeMaps.en[k] && val.trim() !== '') {
        findings.untranslatedValues.push(`[${lang}] Identical to EN (${k}): "${val}"`);
      }
      const enPh = extractPlaceholders(localeMaps.en[k]);
      const langPh = extractPlaceholders(val);
      if (JSON.stringify(enPh) !== JSON.stringify(langPh)) {
        findings.placeholders.push(`[${lang}] Placeholder mismatch on ${k}: expected [${enPh.join(', ')}], got [${langPh.join(', ')}]`);
      }
    }
  }

  for (const k of keys) {
    if (!(k in localeMaps.en)) {
      findings.keyParity.push(`[${lang}] Extra orphan key not in en.json: ${k}`);
    }
  }
}

// 2. FR/IT Glossary Rule: AI = Disability Insurance (IV/Disability), IA = Artificial Intelligence
for (const lang of ['fr', 'it']) {
  for (const [k, val] of Object.entries(localeMaps[lang])) {
    const isIvKey = k === 'nodes.IV' || k === 'nodes.Disability';
    if (!isIvKey && /\bAI\b/.test(val)) {
      findings.frItGlossary.push(`[${lang}] Uses "AI" instead of "IA" in ${k}: "${val}"`);
    }
    if (isIvKey && !/\bAI\b/.test(val)) {
      findings.frItGlossary.push(`[${lang}] Missing "AI" for Disability Insurance in ${k}: "${val}"`);
    }
  }
}

// 3. Swiss Formatting & Official Acronyms Consistency Check
for (const lang of LANGS) {
  const allText = Object.values(localeMaps[lang]).join(' ');
  if (lang === 'fr' && /\bSKOS\b/.test(allText)) {
    findings.swissAcronyms.push(`[fr] Uses German acronym SKOS instead of CSIAS`);
  }
  if (lang === 'it' && /\bSKOS\b/.test(allText)) {
    findings.swissAcronyms.push(`[it] Uses German acronym SKOS instead of COSAS`);
  }
}

// 4. Scan src/components/** and src/charts/** for hardcoded English UI/Chart strings
const uiFiles = [
  ...walkFiles(join(ROOT, 'src', 'components'), ['.tsx', '.ts']),
  ...walkFiles(join(ROOT, 'src', 'charts'), ['.tsx', '.ts']),
];

const uiPatterns = [
  { label: 'ECharts series/axis hardcoded string', regex: /\b(name|yAxisName):\s*'([A-Z][^']+)'/g },
  { label: 'Hardcoded chart data array', regex: /data:\s*\[\s*'([A-Za-z][^']+)'/g },
  { label: 'Hardcoded label/dictionary map', regex: /\bSHORT_EVENT_LABELS\b/g },
  { label: 'Hardcoded placeholder/title attr', regex: /\b(placeholder|title)="([A-Za-z][^"{]+)"/g },
  { label: 'Hardcoded JSX text', regex: />\s*([A-Z][a-zA-Z0-9 ,.&/()-]{3,})\s*</g },
];

for (const file of uiFiles) {
  const rel = relative(ROOT, file).replaceAll('\\', '/');
  const lines = readFileSync(file, 'utf8').split(/\r?\n/);
  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('//') || trimmed.startsWith('*') || trimmed.startsWith('import ')) return;
    for (const { label, regex } of uiPatterns) {
      regex.lastIndex = 0;
      const m = regex.exec(line);
      if (m) {
        // Ignore pure TypeScript type/JSX prop expressions or CSS/URLs
        if (line.includes('t(') && !label.includes('chart') && !label.includes('ECharts')) continue;
        findings.hardcodedComponentsCharts.push(`${rel}:${idx + 1} [${label}] -> ${trimmed}`);
      }
    }
  });
}

// 5. Scan src/data/** for untranslated display strings (excluding verified primary source citations in sources.ts)
const dataFiles = walkFiles(join(ROOT, 'src', 'data'), ['.ts']);
for (const file of dataFiles) {
  const rel = relative(ROOT, file).replaceAll('\\', '/');
  if (rel.endsWith('src/data/sources.ts')) continue;
  const lines = readFileSync(file, 'utf8').split(/\r?\n/);
  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (/^(lineageGroup|thematicCategory):\s*'/.test(trimmed)) {
      findings.hardcodedData.push(`${rel}:${idx + 1} -> ${trimmed}`);
    }
  });
}

console.log('=== Helvetic Pact Simulator: i18n & Hardcoded String Audit ===');
console.log(`Key Parity issues: ${findings.keyParity.length}`);
findings.keyParity.forEach((f) => console.log('  -', f));

console.log(`Placeholder Parity issues: ${findings.placeholders.length}`);
findings.placeholders.forEach((f) => console.log('  -', f));

console.log(`Untranslated EN copies: ${findings.untranslatedValues.length}`);
findings.untranslatedValues.forEach((f) => console.log('  -', f));

console.log(`FR/IT AI vs IA Glossary issues: ${findings.frItGlossary.length}`);
findings.frItGlossary.forEach((f) => console.log('  -', f));

console.log(`Swiss Acronym issues: ${findings.swissAcronyms.length}`);
findings.swissAcronyms.forEach((f) => console.log('  -', f));

console.log(`Hardcoded UI/Chart strings (src/components & src/charts): ${findings.hardcodedComponentsCharts.length}`);
findings.hardcodedComponentsCharts.forEach((f) => console.log('  -', f));

console.log(`Untranslated display strings in src/data/**: ${findings.hardcodedData.length}`);
findings.hardcodedData.forEach((f) => console.log('  -', f));

const totalFailures =
  findings.keyParity.length +
  findings.placeholders.length +
  findings.untranslatedValues.length +
  findings.frItGlossary.length +
  findings.swissAcronyms.length +
  findings.hardcodedComponentsCharts.length;

if (totalFailures > 0) {
  console.error(`\ni18n audit FAILED with ${totalFailures} blocking finding(s) (+ ${findings.hardcodedData.length} data-layer display strings).`);
  process.exit(1);
}

console.log('\ni18n audit PASSED.');
