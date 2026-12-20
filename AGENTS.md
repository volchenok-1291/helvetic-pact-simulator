# Helvetic Pact Simulator — Workspace Rules

## Identity, Attribution & Branding
- Project name: **Helvetic Pact Simulator**
- Mandatory visible attribution on the persistent footer and About modal (localized in EN/FR/DE/IT/RM):
  - EN: "Developed by a concerned citizen with AI help (Gemini & Antigravity) — a tool by the people, for the people."
  - FR: "Développé par un citoyen concerné avec l'aide de l'IA (Gemini & Antigravity) — un outil par le peuple, pour le peuple."
  - DE: "Entwickelt von einem engagierten Bürger mit KI-Hilfe (Gemini & Antigravity) — ein Werkzeug vom Volk, für das Volk."
  - IT: "Sviluppato da un cittadino impegnato con l'aiuto dell'IA (Gemini & Antigravity) — uno strumento del popolo, per il popolo."
  - RM: "Sviluppà d'in burgais engaschà cun agid da l'IA (Gemini & Antigravity) — in instrument dal pievel, per il pievel."
- Include a clickable **"About the co-creator"** link pointing to `[https://www.linkedin.com/in/tristan-trevissick-3ba843119/](https://www.linkedin.com/in/tristan-trevissick-3ba843119/)` (opens in a new tab).
- Place a small, clean **"Powered by ICUBE SA"** badge in the bottom-right corner with a clickable link to `[https://icube-sa.ch](https://icube-sa.ch)` (opens in a new tab).
- Scenario Framing: Clearly badge **"Five-Pillar Rebalancing"** and **"Helvetic Pact 2.0"** in the UI as *Citizen-Proposed Scenarios (Illustrative)* — not official laws — so visitors understand they are constructive starting points for direct-democracy debate.

## Tech Stack Invariants
- Frontend: React 19 + TypeScript (strict mode) + Vite + Tailwind CSS.
- Charts: Apache ECharts 6 via selective tree-shaken imports (`echarts/core`) ONLY. Do not install Plotly or D3 for standard charts.
- Validation: Always use `zod` for URL state decoding, JSON scenario imports, and seed data schema validation.
- URL State: Use `lz-string` (`compressToEncodedURIComponent` / `decompressFromEncodedURIComponent`) with a `schemaVersion` field. Keep compressed URLs under 2,000 characters; show a graceful warning pointing to JSON export if exceeded.
- i18n: `react-i18next` supporting `en`, `fr`, `de`, `it`, and `rm` (Rumantsch Grischun). Never hard-code visible English UI strings in JSX components. Use `Intl.NumberFormat` with explicit Swiss locales (`en-CH`, `fr-CH`, `de-CH`, `it-CH`, `rm-CH`) and `CHF` pinned as currency. Include a subtle footnote in Romansh mode welcoming native-speaker phrasing suggestions.
- Critical French/Italian acronym rule: Use **AI** strictly for *Assurance-invalidité* / *Assicurazione invalidità* (IV) and **IA** strictly for *Intelligence artificielle* / *Intelligenza artificiale*.
- BI Exports: Lazy-load `@duckdb/duckdb-wasm` inside a Web Worker ONLY when the user clicks Parquet export or opens the SQL Explorer. Never bundle DuckDB-WASM in the main initial entry chunk.
- Database: PostgreSQL (Neon-compatible SQL migrations + seed scripts) + Git-tracked JSON/SQL seed files so the frontend runs statically on Cloudflare Pages AND syncs cleanly to Neon PostgreSQL for external BI tools (Metabase, Superset, Looker Studio).
- Open Source Licenses: MIT License for code, CC BY 4.0 for curated data.

## Visual Charter (Strict — Inspired by ICUBE SA & Swiss Editorial Design)
- Inspect `[https://icube-sa.ch](https://icube-sa.ch)` for visual inspiration: clean Swiss Red (`#D52B1E`) and crisp White (`#FFFFFF`) canvas, Primary Text `#111111`, Secondary Text `#575B5F`, dark slate typography, high readability.
- Consistent Sankey & Chart Entity Colors across ALL views:
  - Payroll Contributions / BVG / Old-Age Pensions: `#1A73E8`
  - Public Taxes & VAT / AHV (1st Pillar): `#D93025`
  - Health Premiums / OKP / Healthcare Benefits: `#0F8B78`
  - Capital, Fund Drawdowns & Deficit: `#D97706`
  - Reserves & Admin: `#64748B`
  - UVG / EO / FamZ: `#4F46E5`
  - IV (Disability): `#9333EA`
  - EL & Social Help: `#EA580C`
  - ALV (Unemployment): `#0891B2`
- Sankey layout MUST preserve fixed top-to-bottom column order (`layoutIterations: 0` or deterministic node ordering) and highlight upstream/downstream flows on hover (`emphasis: { focus: 'adjacency' }`).
- NEVER build dual-axis charts or radar charts.

## Engineering & Verification Standards
- Decouple pure TypeScript simulation math (`src/engine/`) completely from React UI components (`src/components/`).
- Every milestone MUST pass `npm run typecheck`, `npm run test` (Vitest), and `npm run build`.
- Never weaken or delete an existing test assertion to make tests pass.
