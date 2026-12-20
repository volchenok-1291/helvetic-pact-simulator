import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();
const sourcesText = readFileSync(join(ROOT, 'src', 'data', 'sources.ts'), 'utf8');

const entries = [];
const blockRegex = /id:\s*'([^']+)'[\s\S]*?url:\s*'([^']+)'/g;
let m;
while ((m = blockRegex.exec(sourcesText)) !== null) {
  entries.push({ id: m[1], url: m[2] });
}

const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

async function checkUrl(entry) {
  if (!entry.url.startsWith('https://')) {
    return { ...entry, status: 'NON_HTTPS', code: 0, category: 'BROKEN' };
  }

  const tryFetch = async (method) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    try {
      const res = await fetch(entry.url, {
        method,
        redirect: 'follow',
        signal: controller.signal,
        headers: {
          'User-Agent': USER_AGENT,
          Accept: 'text/html,application/xhtml+xml,application/pdf,*/*;q=0.8',
        },
      });
      return { ok: res.ok, code: res.status };
    } finally {
      clearTimeout(timer);
    }
  };

  try {
    const res = await tryFetch('GET');

    if (res.code >= 200 && res.code < 400) {
      return { ...entry, status: 'OK', code: res.code, category: 'OK' };
    }
    if (res.code === 403 || res.code === 429) {
      return { ...entry, status: `HTTP_${res.code}`, code: res.code, category: 'BOT_BLOCKED' };
    }
    return { ...entry, status: `HTTP_${res.code}`, code: res.code, category: 'BROKEN' };
  } catch (err) {
    const msg = err instanceof Error ? err.name || err.message : 'FETCH_ERROR';
    return { ...entry, status: msg, code: 0, category: 'BROKEN' };
  }
}

async function run() {
  console.log(`=== Helvetic Pact Simulator: Live Source URL Audit (${entries.length} URLs) ===`);
  const results = [];
  const batchSize = 8;
  for (let i = 0; i < entries.length; i += batchSize) {
    const batch = entries.slice(i, i + batchSize);
    const batchResults = await Promise.all(batch.map(checkUrl));
    results.push(...batchResults);
  }

  const ok = results.filter((r) => r.category === 'OK');
  const botBlocked = results.filter((r) => r.category === 'BOT_BLOCKED');
  const broken = results.filter((r) => r.category === 'BROKEN');

  console.log(`OK (2xx/3xx): ${ok.length}`);
  console.log(`BOT_BLOCKED (403/429): ${botBlocked.length}`);
  for (const r of botBlocked) {
    console.log(`  [BOT_BLOCKED] ${r.id} (${r.status}) -> ${r.url}`);
  }

  console.log(`BROKEN (404/5xx/Timeout/Non-HTTPS): ${broken.length}`);
  for (const r of broken) {
    console.log(`  [BROKEN] ${r.id} (${r.status}) -> ${r.url}`);
  }

  if (broken.length > 0) {
    process.exit(1);
  }
}

run();
