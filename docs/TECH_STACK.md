# Tech Stack Matrix — Helvetic Pact Simulator

This reference documents every runtime, build, database, and QA technology used in the project (`package.json`), why it was chosen, and how bundle boundaries are enforced.

---

## 1. Core Stack

| Layer | Technology | Version | Role | Architectural Rationale |
| :--- | :--- | :--- | :--- | :--- |
| **UI Framework** | React | `^19.0.0` | Component UI & lazy route splitting | Concurrent rendering with zero runtime CSS-in-JS overhead |
| **Language** | TypeScript | `^5.7.3` | Strict-mode typing (`strict: true`) | Catches schema and flow-model regressions at compile time |
| **Build & Bundler** | Vite | `6.x` | HMR, `manualChunks`, ES Workers, `?raw` imports | Deterministic chunk isolation for ECharts, Mermaid, and DuckDB |
| **Styling** | Tailwind CSS | `^4.0.9` | Swiss editorial palette (`#D52B1E` / `#FFFFFF`) | Minimal utility CSS with consistent responsive breakpoints |
| **Charts** | Apache ECharts | `^6.0.0` | Selective `echarts/core` imports | Fixed-column Sankey (`layoutIterations: 0`) & `#FFFFFF` PNG/SVG export |
| **Diagrams** | Mermaid | `^13.0.0` | Lazy-loaded strict SVG rendering on `/architecture` | Single-source `.mmd` files usable in GitHub, docs, and the web UI |
| **Icons** | Lucide React | `^0.475.0` | Tree-shaken SVG icons | Consistent stroke icons without icon-font downloads |
| **Schema & URL State** | Zod + LZ-String | `^3.24.2` / `^1.5.0` | Runtime validation & `#s=...` URL compression | Stateless scenario sharing (< 2,000 chars) without backend sessions |
| **i18n** | i18next + react-i18next | `^24.2.3` / `^15.4.1` | 5-language UI (`en`, `fr`, `de`, `it`, `rm`) | Full Swiss national language parity + `Intl.NumberFormat` `CHF` |
| **In-Browser BI** | DuckDB-WASM | `^1.29.0` | Web Worker Parquet export & read-only SQL | Cloudflare-safe (`mvp`/`eh`, no `COOP`/`COEP` headers) |
| **BI Warehouse** | Neon PostgreSQL + `pg` | `^8.14.1` | Idempotent SQL sync (`npm run db:sync`) | Tidy star-schema views for Metabase, Superset, and Looker Studio |
| **Edge Hosting** | Cloudflare Workers Builds | `wrangler.jsonc` | Static `ASSETS` serving + `POST /api/feedback` | Zero-maintenance edge SPA routing without `public/_redirects` |
| **Testing & QA** | Vitest + Node Audits | `^3.0.7` | Math invariants, i18n, static WCAG/bundle, links | Automated guardrails against math drift or bundle bloat |

---

## 2. Explicit Non-Goals & Constraints

- **No Plotly or D3**: All standard charts use tree-shaken `echarts/core` (`vite.config.ts` isolates `echarts` into its own chunk).
- **No DuckDB-WASM or Mermaid in Main Bundle**: `scripts/audit-static.mjs` enforces that `dist/assets/index-*.js` never includes `duckdb-wasm` or `AsyncDuckDB`, and `ArchitecturePage` lazy-loads `mermaid` only when `/architecture` is visited.
- **No Analytics or Tracking Cookies**: Zero third-party trackers; `scripts/audit-static.mjs` fails the build if tracking patterns appear.
- **No Unauthenticated Client DB Writes**: The browser never connects to PostgreSQL directly; Neon is populated via `npm run db:sync` in CI or maintainer environments.
