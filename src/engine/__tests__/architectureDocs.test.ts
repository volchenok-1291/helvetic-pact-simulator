import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { matchRoute } from '../../router/Router';

const ROOT = process.cwd();

describe('Architecture Documentation & Routing Integrity', () => {
  it('routes /architecture and /architecture/ to the architecture route', () => {
    expect(matchRoute('/architecture')).toEqual({ name: 'architecture' });
    expect(matchRoute('/architecture/')).toEqual({ name: 'architecture' });
  });

  it('validates docs/architecture.json manifest and Cloudflare Workers Builds metadata', () => {
    const manifestPath = join(ROOT, 'docs', 'architecture.json');
    expect(existsSync(manifestPath)).toBe(true);

    const manifest = JSON.parse(readFileSync(manifestPath, 'utf8')) as {
      schemaVersion: number;
      hosting: { provider: string; configFile: string; workerEntry: string; assetsBinding: string };
      diagrams: Array<{ id: string; file: string; diagramType: string }>;
    };

    expect(manifest.schemaVersion).toBe(1);
    expect(manifest.hosting.provider).toBe('Cloudflare Workers Builds');
    expect(manifest.hosting.configFile).toBe('wrangler.jsonc');
    expect(manifest.hosting.workerEntry).toBe('worker/index.ts');
    expect(manifest.hosting.assetsBinding).toBe('ASSETS');
    expect(manifest.diagrams).toHaveLength(5);
  });

  it('verifies every .mmd diagram file exists, is non-empty, and starts with a valid Mermaid header', () => {
    const manifest = JSON.parse(
      readFileSync(join(ROOT, 'docs', 'architecture.json'), 'utf8'),
    ) as {
      diagrams: Array<{ id: string; file: string; diagramType: string }>;
    };

    for (const diag of manifest.diagrams) {
      const fullPath = join(ROOT, diag.file);
      expect(existsSync(fullPath)).toBe(true);
      const content = readFileSync(fullPath, 'utf8').trim();
      expect(content.length).toBeGreaterThan(20);
      expect(
        content.startsWith('flowchart ') || content.startsWith('erDiagram'),
      ).toBe(true);
    }
  });
});
