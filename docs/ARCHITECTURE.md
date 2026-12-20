# System Architecture — Helvetic Pact Simulator

The **Helvetic Pact Simulator** is a static-first, client-side civic modeling platform built for Swiss direct-democracy debate. All simulation math runs deterministically in the browser with zero server-side state, zero tracking cookies, and full source-to-chart data lineage.

> **Machine-Readable Manifest:** See [`docs/architecture.json`](./architecture.json) for a structured JSON index of all modules, diagrams, dependencies, and architectural invariants.

---

## 1. High-Level Topology & Production Hosting

The application is deployed via **Cloudflare Workers Builds** (`wrangler.jsonc`):

- **Edge Worker (`worker/index.ts`)**: Handles `POST /api/feedback` via `functions/api/feedback.ts` (forwarding to an optional `FEEDBACK_WEBHOOK_URL` secret) and delegates all other requests to the `ASSETS` binding.
- **Static SPA Assets (`./dist`)**: Served directly from Cloudflare's edge with `not_found_handling: "single-page-application"` so deep links (`/simulator`, `/guide`, `/architecture`, `/diary/:slug`, etc.) resolve cleanly without `public/_redirects`.
- **In-Browser BI Worker (`src/workers/duckdb.worker.ts`)**: Lazy-loads `@duckdb/duckdb-wasm` (`mvp` / `eh` bundles) inside a dedicated Web Worker only when the user exports Parquet or opens the SQL Explorer. No custom `COOP`/`COEP` headers are required.
- **Optional BI Warehouse (`db/`)**: Idempotent PostgreSQL schema, seed data, and star-schema views (`v_bi_annual_flows`, `v_bi_kpis`) synced to **Neon Serverless PostgreSQL** via `npm run db:sync` for external BI tools (Metabase, Apache Superset, Looker Studio).

![System & Deployment Architecture](./diagrams/01-system-deployment.mmd)

Source: [`docs/diagrams/01-system-deployment.mmd`](./diagrams/01-system-deployment.mmd)

---

## 2. Pure Simulation Engine & Mathematical Guardrails

All financial and demographic modeling lives in `src/engine/`, completely decoupled from React UI components:

- **Anchor & Disruption Interpolation (`src/engine/sankeyModel.ts`)**: Exact official anchors for `2025–2027`, linearly interpolated to `2035` between Baseline and High-Disruption endpoints based on weighted AI/automation exposure and retraining mitigation.
- **Guardrail #1 — No Double-Counting (`src/engine/policyEvents.ts`)**: `pact2ExecutionPct` serves as the single source of truth for Helvetic Pact 2.0 Waves 1–3, and enabling the Five-Pillar CIT Capture event automatically disables standalone Corporate Profit Capture.
- **Guardrail #2 — Strict Per-Institution Conservation (`src/engine/conservation.ts`)**: `balanceAndClampLinks()` clamps all flows to `>= 0` (dropping `<= 0.001`) and guarantees `sumIn === sumOut` for all 7 Swiss social institutions.
- **11-Year Trajectory & Companion Models**: `simulateTrajectory()` rolls forward the Compenswiss AHV reserve (`CHF 44.6 Bn` end-2025 at a conservative `6.0%` return), alongside `computeFourYearStressTest()`, `calculateBvgCliff()`, and `calculateCareAndSafety()`.

Source: [`docs/diagrams/02-simulation-engine-dataflow.mmd`](./diagrams/02-simulation-engine-dataflow.mmd)

---

## 3. Frontend, Routing, URL State & i18n

- **Custom History API Router (`src/router/Router.tsx`)**: Zero-dependency client router supporting `/`, `/simulator?tab=...`, `/guide`, `/architecture`, `/diary`, `/diary/:slug`, `/releases`, and `/feedback`, plus automatic redirect from legacy `/#s=...` links to `/simulator#s=...`.
- **Stateless URL Codec (`src/engine/scenarioCodec.ts`)**: Compresses `ScenarioConfig` (`schemaVersion: 1`) with `lz-string` and validates on decode with `zod`. Compact template-name substitution keeps standard URLs under `2,000` characters, with a graceful warning pointing to JSON export if exceeded.
- **5-Language Localization (`src/i18n/`)**: Full parity across `en`, `fr`, `de`, `it`, and `rm` (Rumantsch Grischun) with Swiss `Intl.NumberFormat` locales (`*-CH`, `CHF` pinned) and automated glossary enforcement (`IA` vs `AI` in FR/IT, `CSIAS`/`COSAS`).

Source: [`docs/diagrams/03-frontend-state-i18n.mmd`](./diagrams/03-frontend-state-i18n.mmd)

---

## 4. Bundle-Splitting & Performance Hygiene

- **Main Entry (`index-*.js`)**: Contains React 19, Router, i18next, and Landing/Shell UI.
- **Lazy Chunks**:
  - `echarts-*.js`: Selective `echarts/core` imports via `vite.config.ts` `manualChunks`.
  - `ArchitecturePage` + `mermaid`: Code-split via `React.lazy` and dynamic `import('mermaid')` so Mermaid never loads on `/` or `/simulator`.
  - `diaryContent/*.ts`: Code-split article chunks parsed from `diary/en/*.md?raw` via `src/data/diaryMarkdown.ts`, with lazy-loaded infographic PNGs (`diary/assets/en/*.png`).
  - `duckdb.worker-*.js`: Isolated ES Web Worker instantiated on-demand in Tab 4.
- Verified automatically on every build by `scripts/audit-static.mjs`.
