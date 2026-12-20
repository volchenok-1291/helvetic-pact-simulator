---
name: verify-simulator
description: "Run complete mathematical invariant tests, build verification, and live /browser visual checks across EN/FR/DE/IT/RM viewports for the Helvetic Pact Simulator."
---

# Verify Helvetic Pact Simulator

Follow these steps in order after implementing any feature or model change:

1. **Typecheck & Unit Tests:** Run `npm run typecheck && npm run test`. Confirm:
   - Exact flow conservation across 2025 Actuals (223.7 Bn), 2026 Projected (232.8 Bn), 2027 Reconciled Baseline (239.6 Bn), 2035 Baseline (300.5 Bn), and 2035 High-Disruption (305.5 Bn).
   - 4-year stress test parity (546,098 displaced jobs, CHF 107,500 blended wage, CHF 25.1 Bn permanent gap).
   - Helvetic Pact 2.0 100% execution closes the CHF 25.1 Bn gap to CHF 0.0 Bn.
   - Zod URL codec round-trips cleanly under 2,000 characters.
2. **Production Bundle Check:** Run `npm run build` and verify `@duckdb/duckdb-wasm` is NOT in the main entry chunk (must be dynamically imported).
3. **Live Browser Verification (`/browser`):** Start the dev server and use `/browser` to:
   - Verify zero console errors and zero horizontal overflow on desktop (1280x800) and mobile (390x844).
   - Confirm the ECharts Sankey renders with all 3 columns legible and interactive hover highlighting working.
   - Toggle all 4 scenario presets and confirm KPI cards, charts, and Citizen-Proposed Scenario badges update dynamically.
   - Switch UI language across all 5 Swiss languages (EN → FR → DE → IT → RM) and confirm French/Italian use "IA" for Artificial Intelligence and "AI" for Disability Insurance, Romansh displays the native-speaker feedback note, and numbers format with Swiss locale rules.
   - Open Tab 5 (Sources & Data Lineage Map) and confirm the collapsible ECharts Tree renders with clickable external links.
   - Click a metric citation badge and confirm the Source Drawer opens with institution name, data type badge, and clickable URL.
   - Confirm footer links ("Powered by ICUBE SA" → `[https://icube-sa.ch](https://icube-sa.ch)` and "About the co-creator" → LinkedIn) render cleanly.
   - Capture screenshots as artifacts for human review.
