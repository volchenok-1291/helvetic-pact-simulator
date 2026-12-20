---
name: full-qa-audit
description: "Run the comprehensive 6-phase QA audit for the Helvetic Pact Simulator (i18n/hardcoded-string scan, Vitest math & hostile-boundary invariants, static metadata/security/WCAG/bundle hygiene, live source URL check, and production-preview E2E + 5-language browser sweep) and output qa_report.md."
---

# Full QA Audit — Helvetic Pact Simulator

Execute **all 6 phases** in order. **Never silently skip failures**—if any phase fails, record every exact `file:line`, URL, or console error and continue through all remaining phases so `qa_report.md` is complete.

---

## Phase 1: TypeScript & Exhaustive Math/Engine Suite
Run:
```sh
npm run typecheck
npm run test
```
Verify:
- Zero TypeScript errors (`tsc --noEmit`).
- All 6 Vitest suites pass (`conservation`, `stressTest`, `policyEvents`, `bvgAndCare`, `scenarioCodec`, `qaInvariants`):
  - Exact 5 reconciled Sankey anchor tables (`223.7`, `232.8`, `239.6`, `300.5`, `305.5`) and per-institution conservation (`<= 0.01` CHF Bn) across `2025–2035`.
  - Cross-tab parity across Tab 1 KPIs, Tab 1 Sankey columns, Tab 2 Trajectory, and Tab 4 Waterfall (`0.0` drift).
  - Tab 1 Pact 2.0 slider (`0%`, `50%`, `100%`) ↔ Tab 4 Pact 2.0 offset parity with zero double-counting.
  - 4-year stress test parity (`546,098` jobs, `CHF 107.5k`, `CHF 58.7 Bn`, `CHF 25.1 Bn`).
  - Hostile user extreme boundaries (all min/max sliders, stacked events, extreme BVG/Care inputs) produce zero `NaN`, `Infinity`, or `-0.0` / `-0,0`.
  - Malformed hash (`#s=corrupted_garbage_123`) and invalid JSON decode gracefully.

---

## Phase 2: i18n & Missing Translation Audit
Run:
```sh
npm run test:i18n
```
Verify:
- 100% key parity and `{{placeholder}}` parity across `en.json`, `fr.json`, `de.json`, `it.json`, and `rm.json`.
- Zero untranslated English strings copied into non-EN locales.
- French/Italian glossary rule (`AI` = Disability Insurance, `IA` = Artificial Intelligence) and Swiss acronyms (`BFS/OFS`, `BSV/OFAS`, `SKOS/CSIAS/COSAS`).
- Zero hardcoded English strings bypassing `t(...)` in `src/components/**`, `src/charts/**`, or `src/data/**`.

---

## Phase 3: Production Build & Static Credibility / Resilience Audit
Run **in this exact order**:
```sh
npm run build
npm run test:static
```
Verify:
- `index.html` includes `<title>`, `<meta name="description">`, Open Graph (`og:title`, `og:description`, `og:url`), and Swiss favicon.
- Zero third-party tracking scripts/cookies, and all `target="_blank"` links include `rel="noopener noreferrer"`.
- Static WCAG basics (icon-only `<button>` elements have `aria-label` or `title`; `<dialog>` elements have `aria-labelledby`).
- `EChartCanvas.tsx` exports PNG/SVG with solid white (`#FFFFFF`) background.
- `@duckdb/duckdb-wasm` is strictly lazy-loaded in `dist/assets/duckdb.worker-*.js` and absent from `dist/assets/index-*.js`. Record exact JS/CSS bundle sizes.

---

## Phase 4: Live Source URL Audit
Run:
```sh
npm run test:links
```
Verify all 45 URLs in `src/data/sources.ts` use `https://` and classify every URL as `OK (2xx/3xx)`, `BOT_BLOCKED (403/429)`, or `BROKEN (404/5xx/Timeout)`. List **every** `BOT_BLOCKED` and `BROKEN` URL individually in `qa_report.md`.

---

## Phase 5: Production Preview Browser E2E & 5-Language Sweep
Start the production preview server:
```sh
npm run preview -- --port 4173
```
Run `/browser` (`Model: "flash"`) against `http://localhost:4173/` on **Desktop (`1280×800`)** and **Mobile (`390×844`)**:
1. **Console & Overflow:** Assert `0` console errors, `0` uncaught page errors, and `0` horizontal overflow on all 5 tabs.
2. **Tab 1:** Switch all 4 presets (confirm *Citizen-Proposed Scenario (Illustrative)* badge on Five-Pillar & Pact 2.0), scrub years `2025 → 2035`, move sliders, verify KPIs & Sankey update without label clipping, and click **PNG** and **SVG** export buttons (`0` console errors).
3. **Tab 2:** Verify both trajectory charts render and reserve exhaustion indicator updates (`Baseline → High-Disruption`).
4. **Tab 3:** Toggle 2026 vs. 2027 rules, adjust BVG Age-45 & Nursing/Suva controls, verify zero `NaN`.
5. **Tab 4:** Toggle events, shift a start year, add a custom event, verify Waterfall updates cleanly.
6. **Tab 5:** Test all 4 provenance filter pills, search bar, click a source node → Source Drawer opens with a valid external URL.
7. **Global & Resilience:**
   - Test Share Link (`#s=...` restores exact state on reload).
   - Load `/#s=corrupted_garbage_123` and assert graceful fallback (no crash).
   - Open About Modal and dismiss via keyboard `Escape` key.
   - Verify footer links (`https://icube-sa.ch`, LinkedIn).
8. **5-Language Live Sweep (`EN → FR → DE → IT → RM`):**
   - Switch languages across Tabs 1–5.
   - Assert zero raw i18n key leaks (`tab1.`, `tab4.`, `nodes.`).
   - Assert switching languages preserves active tab, year, and scenario.
   - Assert Romansh feedback footnote appears **only** in `rm`.
   - Flag any leftover English text rendered in charts, tables, or tooltips.

Stop the preview server daemon after Phase 5 completes.

---

## Phase 6: Generate `qa_report.md`
Write a structured `qa_report.md` summarizing:
1. Master Pass/Fail Table (Phases 1–5 + all 11 Credibility & Resilience checks)
2. Exact `file:line` Inventory of Bugs, Missing Translations & Hardcoded Strings
3. Bundle Sizes & DuckDB-WASM Lazy-Load Audit
4. Full Source URL Audit (every `BOT_BLOCKED` and `BROKEN` URL listed individually)
5. Live Browser E2E & 5-Language Sweep Results
