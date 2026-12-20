import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = process.cwd();

function walkFiles(dir, exts) {
  const results = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      if (entry === 'node_modules' || entry === 'dist') continue;
      results.push(...walkFiles(full, exts));
    } else if (exts.some((e) => full.endsWith(e))) {
      results.push(full);
    }
  }
  return results;
}

const checks = [];

// 1. Social Share & Metadata (index.html)
const indexHtml = readFileSync(join(ROOT, 'index.html'), 'utf8');
const hasTitle = /<title>[^<]+<\/title>/i.test(indexHtml);
const hasDesc = /<meta\s+name="description"\s+content="[^"]+"/i.test(indexHtml);
const hasOgTitle = /property="og:title"/i.test(indexHtml);
const hasOgDesc = /property="og:description"/i.test(indexHtml);
const hasOgUrl = /property="og:url"/i.test(indexHtml);
const hasFavicon = /rel="icon"/i.test(indexHtml);

checks.push({
  name: 'Social Share & Metadata (index.html)',
  pass: hasTitle && hasDesc && hasOgTitle && hasOgDesc && hasOgUrl && hasFavicon,
  details: `title=${hasTitle}, description=${hasDesc}, og:title=${hasOgTitle}, og:description=${hasOgDesc}, og:url=${hasOgUrl}, favicon=${hasFavicon}`,
});

// 2. Privacy & Link Security
const srcFiles = walkFiles(join(ROOT, 'src'), ['.ts', '.tsx']);
const trackingPatterns = /google-analytics|gtag|googletagmanager|plausible|mixpanel|segment|hotjar|document\.cookie/i;
const trackingHits = [];
if (trackingPatterns.test(indexHtml)) trackingHits.push('index.html');
for (const f of srcFiles) {
  const txt = readFileSync(f, 'utf8');
  if (trackingPatterns.test(txt)) trackingHits.push(relative(ROOT, f));
}

const unsafeBlankLinks = [];
for (const f of srcFiles) {
  const lines = readFileSync(f, 'utf8').split(/\r?\n/);
  lines.forEach((l, i) => {
    if (l.includes('target="_blank"')) {
      const windowText = lines.slice(Math.max(0, i - 2), i + 3).join(' ');
      if (!windowText.includes('noopener') || !windowText.includes('noreferrer')) {
        unsafeBlankLinks.push(`${relative(ROOT, f)}:${i + 1}`);
      }
    }
  });
}

checks.push({
  name: 'Privacy & Link Security',
  pass: trackingHits.length === 0 && unsafeBlankLinks.length === 0,
  details: `trackingHits=${trackingHits.length}, unsafeBlankLinks=${unsafeBlankLinks.length} (${unsafeBlankLinks.join(', ')})`,
});

// 3. Accessibility (Static WCAG Basics)
const missingAriaDialogs = [];
const iconOnlyButtonsMissingLabel = [];
for (const f of srcFiles.filter((p) => p.endsWith('.tsx'))) {
  const content = readFileSync(f, 'utf8');
  const rel = relative(ROOT, f).replaceAll('\\', '/');
  if (content.includes('<dialog') && !content.includes('aria-labelledby')) {
    missingAriaDialogs.push(rel);
  }
  // Flag buttons that render only an <X /> or icon component without text or aria-label/title
  const btnMatches = content.matchAll(/<button[\s\S]*?<\/button>/g);
  for (const bm of btnMatches) {
    const block = bm[0];
    const hasIconOnly = /<(X|Info|Plus|Download|Upload|Copy|Play|Pause|Search|Database)\b[^>]*\/>/.test(block) && !/<span>/.test(block) && !/\{t\(/.test(block);
    if (hasIconOnly && !block.includes('aria-label') && !block.includes('title=')) {
      iconOnlyButtonsMissingLabel.push(rel);
    }
  }
}

checks.push({
  name: 'Accessibility (Static WCAG Basics)',
  pass: missingAriaDialogs.length === 0 && iconOnlyButtonsMissingLabel.length === 0,
  details: `missingDialogAriaLabelledBy=${missingAriaDialogs.length}, iconOnlyBtnsWithoutLabel=${iconOnlyButtonsMissingLabel.length}`,
});

// 4. Chart Export Background (#FFFFFF)
const chartCanvas = readFileSync(join(ROOT, 'src', 'components', 'common', 'EChartCanvas.tsx'), 'utf8');
const hasWhiteBg = /backgroundColor:\s*['"]#FFFFFF['"]/i.test(chartCanvas);
checks.push({
  name: 'Chart Export Solid White (#FFFFFF) Background',
  pass: hasWhiteBg,
  details: `EChartCanvas.tsx backgroundColor='#FFFFFF' -> ${hasWhiteBg}`,
});

// 5. Bundle & Load Hygiene (dist/assets/)
const assetsDir = join(ROOT, 'dist', 'assets');
let bundlePass = false;
let bundleDetails = 'dist/assets not found — run npm run build first';
const bundleSizes = [];

if (existsSync(assetsDir)) {
  const files = readdirSync(assetsDir);
  let mainEntryHasDuckDb = false;
  let workerExists = false;

  for (const file of files) {
    const full = join(assetsDir, file);
    const sizeKb = (statSync(full).size / 1024).toFixed(2);
    bundleSizes.push(`${file} (${sizeKb} kB)`);
    if (file.startsWith('index-') && file.endsWith('.js')) {
      const js = readFileSync(full, 'utf8');
      if (js.includes('duckdb-wasm') || js.includes('AsyncDuckDB')) {
        mainEntryHasDuckDb = true;
      }
    }
    if (file.includes('duckdb.worker') && file.endsWith('.js')) {
      workerExists = true;
    }
  }
  bundlePass = !mainEntryHasDuckDb && workerExists;
  bundleDetails = `mainEntryHasDuckDb=${mainEntryHasDuckDb}, duckdbWorkerIsolated=${workerExists}`;
}

checks.push({
  name: 'Bundle & DuckDB-WASM Lazy-Load Hygiene',
  pass: bundlePass,
  details: bundleDetails,
});

console.log('=== Helvetic Pact Simulator: Static Credibility & Resilience Audit ===');
for (const c of checks) {
  console.log(`[${c.pass ? 'PASS' : 'FAIL'}] ${c.name}: ${c.details}`);
}
if (bundleSizes.length > 0) {
  console.log('\nBuilt Bundle Assets:');
  bundleSizes.forEach((b) => console.log('  -', b));
}

if (checks.some((c) => !c.pass)) {
  process.exit(1);
}
