# Maintainer & Fork Blueprint ("Build Your Own")

This guide explains how to run, verify, extend, or fork the **Helvetic Pact Simulator** for another country, canton, or policy domain.

---

## 1. Local Development & Full QA Pipeline

```bash
npm install
npm run dev
```

Before opening a pull request or deploying, run the full verification suite:

```bash
npm run typecheck    # Strict TypeScript check (tsc --noEmit)
npm run test         # Vitest mathematical & schema invariants
npm run test:i18n    # 5-language parity, FR/IT IA-vs-AI & CSIAS/COSAS rules, hardcoded string scan
npm run build        # Production TypeScript + Vite bundle
npm run test:static  # Metadata, zero-tracker privacy, WCAG basics, #FFFFFF export, bundle hygiene
npm run test:links   # External source URL reachability check
```

Or run everything in sequence with `npm run qa:all`.

---

## 2. Repository Directory Map

| Path | Purpose |
| :--- | :--- |
| `src/engine/` | Pure TypeScript simulation math, flow conservation, policy events, stress test, BVG cliff, care/safety, and URL codec |
| `src/data/` | Verified primary sources (`sources.ts`), 2025–2035 anchor baselines (`baselines.ts`), presets (`presets.ts`), policy templates, `diaryMarkdown.ts` + code-split `diaryContent/*.ts`, releases, and architecture docs loader |
| `src/state/` | `useSimulatorStore.ts` — connects `ScenarioConfig`, memoized trajectories, URL hash sync, and Source Drawer |
| `src/router/` | Lightweight History API router (`Router.tsx`) with legacy `/#s=...` redirect |
| `src/components/` | Layout shell (`SiteHeader`, `Footer`, `AboutModal`, `SourceDrawer`), Tabs 1–5, `EChartCanvas`, and lazy `MermaidDiagram` |
| `src/pages/` | Top-level routes (`LandingPage`, `SimulatorPage`, `GuidePage`, `ArchitecturePage`, `Diary*`, `ReleasesPage`, `FeedbackPage`) |
| `src/workers/` | Isolated DuckDB-WASM Web Worker (`duckdb.worker.ts`) |
| `src/i18n/` | Locale JSON bundles (`en`, `fr`, `de`, `it`, `rm`) and Swiss `CHF` formatters |
| `worker/` & `functions/api/` | Cloudflare Workers Builds entry (`worker/index.ts`) and `/api/feedback` handler |
| `db/` | Neon PostgreSQL DDL (`schema.sql`), seeds (`seed.sql`), BI views (`bi_views.sql`), and `sync-neon.mjs` |
| `docs/` | Architecture guides, functional spec, tech stack, `.mmd` diagrams, and `architecture.json` |
| `diary/` | Translation-ready Markdown build diary (7 entries), 12-part journalistic series, and localized infographic PNGs (`diary/assets/en/`) |
| `scripts/` | Automated i18n, static security/WCAG/bundle, and link-check auditors |

---

## 3. Extension Recipes

### Recipe A: Add a New Policy Lever or Reform Event
1. Add the field to `PrimaryLevers` or `PolicyEventConfig` in `src/engine/types.ts` and validate it in `src/engine/scenarioCodec.ts` (`zod` schema).
2. Implement its yield/allocation logic in `src/engine/policyEvents.ts` or `src/engine/sankeyModel.ts` — never bypass `balanceAndClampLinks()` in `src/engine/conservation.ts`.
3. Add UI controls in `src/components/tab1/` or `src/components/tab4/`, using i18n keys only.
4. Add unit tests in `src/engine/__tests__/` verifying flow conservation and zero double-counting.

### Recipe B: Add a New Scenario Preset
1. Add the preset ID to `PresetId` (`src/engine/types.ts`) and `ScenarioConfigSchema` (`src/engine/scenarioCodec.ts`).
2. Define the preset configuration in `src/data/presets.ts`.
3. Add localized preset names in all 5 `src/i18n/locales/*.json` files and mark citizen-proposed scenarios clearly.

### Recipe C: Add a Verified Data Source & Sync Neon PostgreSQL
1. Register the source in `src/data/sources.ts` with its `lineageGroup`, `dataType`, `dataVintage`, and verified `url`.
2. Mirror the record in `db/seed.sql` so `v_bi_annual_flows` includes the updated citation.
3. Run `npm run db:sync` with `DATABASE_URL` set to update Neon PostgreSQL.

### Recipe D: Add or Update a Language
1. Update `src/i18n/locales/{en,fr,de,it,rm}.json` with identical keys and `{{placeholder}}` names.
2. In `fr.json` and `it.json`, always use **IA** for Artificial Intelligence and **AI** strictly for Disability Insurance (`nodes.IV` / `nodes.Disability`), and use **CSIAS** (FR) / **COSAS** (IT) instead of `SKOS`.
3. Run `npm run test:i18n` to verify zero parity or glossary errors.

### Recipe E: Update Architecture Diagrams
1. Edit the single-source `.mmd` files in `docs/diagrams/*.mmd` and update `docs/architecture.json` if adding a new diagram.
2. Because `src/data/architectureDocs.ts` imports `docs/diagrams/*.mmd?raw`, the `/architecture` page updates automatically on the next build.
3. Run `npm run test` and `npm run build` to verify diagram manifests and lazy-chunk isolation.
