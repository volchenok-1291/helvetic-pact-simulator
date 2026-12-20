# Helvetic Pact Simulator

An open, accessible, visually led Swiss direct-democracy simulator exploring how AI and automation reshape Switzerland's social protection flows (2025–2035), 2nd-pillar (BVG) pensions, healthcare workforce, and fiscal balance.

- **Code License:** MIT (`LICENSE`)
- **Curated Data License:** CC BY 4.0 (`LICENSE-DATA`)
- **Languages:** English (`en`), Français (`fr`), Deutsch (`de`), Italiano (`it`), Rumantsch Grischun (`rm`)

## Quick Start

```bash
npm install
npm run dev
```

## Verification

```bash
npm run typecheck
npm run test
npm run build
```

## Architecture & Technical Documentation

Live interactive diagrams and full technical-functional documentation are available on the website at **`/architecture`**, backed by single-source files in [`docs/`](docs/):

- **System & Technical Architecture:** [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)
- **Technical-Functional Specification:** [`docs/FUNCTIONAL_SPEC.md`](docs/FUNCTIONAL_SPEC.md)
- **Tech Stack Matrix:** [`docs/TECH_STACK.md`](docs/TECH_STACK.md)
- **Maintainer & Fork Blueprint:** [`docs/CONTRIBUTING.md`](docs/CONTRIBUTING.md)
- **Mermaid Diagram Sources:** [`docs/diagrams/`](docs/diagrams/)
- **Machine-Readable Manifest:** [`docs/architecture.json`](docs/architecture.json)

## Neon PostgreSQL & External BI Sync

1. Set `DATABASE_URL` in your environment (Neon Serverless PostgreSQL connection string).
2. Run:
   ```bash
   npm run db:sync
   ```
3. Connect **Metabase**, **Apache Superset**, or **Looker Studio** directly to the tidy views:
   - `v_bi_annual_flows` (`scenario_id, year, stage, source_node, target_node, chf_bn, source_citation`)
   - `v_bi_kpis` (`scenario_id, year, total_volume_bn, payroll_bn, payroll_share_pct, ...`)

## Cloudflare Workers Builds Deployment

- **Configuration:** [`wrangler.jsonc`](wrangler.jsonc) (`name: "helvetic-pact-simulator"`, `main: "worker/index.ts"`)
- **Build command:** `npm run build`
- **Assets directory:** `./dist` (`not_found_handling: "single-page-application"`, `binding: "ASSETS"`)
- **Edge API:** `POST /api/feedback` handled by `worker/index.ts` -> `functions/api/feedback.ts`
- **DuckDB-WASM:** Uses standard `mvp` / `eh` bundles inside a Web Worker with no custom COOP/COEP headers required.
