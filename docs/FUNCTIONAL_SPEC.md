# Technical-Functional Specification — Helvetic Pact Simulator

This document specifies the domain model, simulation equations, user-facing controls, and BI interfaces of the **Helvetic Pact Simulator** (2025–2035).

---

## 1. 3-Column Social Protection Flow Topology

Every simulated year produces a conserved bipartite-to-bipartite directed graph across 18 nodes in 3 fixed columns (`src/engine/types.ts`):

| Column | Node IDs | Visual Color |
| :--- | :--- | :--- |
| **1. Funding Inputs (4)** | `Payroll`, `Taxes_VAT`, `Health_Prem`, `Capital_Deficit` | `#1A73E8`, `#D93025`, `#0F8B78`, `#D97706` |
| **2. Swiss Institutions (7)** | `BVG` (2nd Pillar), `AHV` (1st Pillar), `OKP` (Health), `UVG_EO_FamZ`, `IV` (Disability), `EL_Social`, `ALV` (Unemployment) | `#1A73E8`, `#D93025`, `#0F8B78`, `#4F46E5`, `#9333EA`, `#EA580C`, `#0891B2` |
| **3. Benefit & Reserve Outputs (7)** | `Pensions`, `Healthcare`, `Reserves_Admin`, `Fam_Acc_EO`, `Disability`, `Social_EL`, `Unemployment` | `#1A73E8`, `#0F8B78`, `#64748B`, `#4F46E5`, `#9333EA`, `#EA580C`, `#0891B2` |

- Sankey layout preserves fixed top-to-bottom column ordering (`layoutIterations: 0`) and adjacency hover highlighting (`emphasis: { focus: 'adjacency' }`).
- Dual-axis and radar charts are prohibited across all views.

---

## 2. Scenarios, Levers & Statutory Parameters

### Built-in Presets (`src/data/presets.ts`)
1. **Baseline 2025–2035 (`baseline`)**: Official statutory trajectory anchored to BSV/BFS/Compenswiss/EFV baselines.
2. **AI High-Disruption (`high_disruption`)**: Full-intensity white-collar AI + mid-wage automation shock without offsetting fiscal reforms.
3. **Five-Pillar Rebalancing (`five_pillar`)**: *Citizen-Proposed Scenario (Illustrative)* — VAT (+2.0 pp), CIT (+3.0 pp), Compute Micro-Levy, CIT Capture, and Capital Gains measures.
4. **Helvetic Pact 2.0 (`pact_2_0`)**: *Citizen-Proposed Scenario (Illustrative)* — Phased reform Waves 1–3 driven by `pact2ExecutionPct`.

### Primary Levers (`PrimaryLevers`, Tab 1)
- `highWageAiDisplacementPct` (`0..100`): High-wage AI exposure (65% weight in disruption factor).
- `midWageAutomationPct` (`0..100`): Mid-wage administrative/operational automation (35% weight).
- `healthcareInflationPct` (`-20..+40`): Scales OKP healthcare benefits (`0.35 * phaseIn`) funded 80% via `Health_Prem` and 20% via `Taxes_VAT`.
- `corporateProfitCapturePct` (`0..100`): Standalone profit capture (up to `CHF 4.2 Bn/yr` phased in), automatically zeroed if `five_pillar_cit_capture` is active.
- `retrainingRetentionPct` (`0..100`): Mitigates up to `40%` of the disruption surge in Sankey interpolation and `35%` in the 4-year stress test.
- `pact2ExecutionPct` (`0..100`): Single source of truth for Pact 2.0 Waves 1–3 (`5.8`, `8.9`, `10.4 CHF Bn/yr` at 100%).

### Advanced Statutory Parameters (`AdvancedStatutoryParams`)
- `use2027Thresholds` (`boolean`): Switches between 2026 and 2027 BVG statutory thresholds.
- `alvCapChf` (`100,000..300,000`): ALV insured salary cap.
- `skosIntakePct` (`0..100`, default `60`): Social assistance (SKOS/CSIAS/COSAS) intake rate.
- `dcPowerTwh` (`2.1..7.0`): Swiss data-center electricity consumption baseline for `dc_power_tax` (`TWh * CHF/kWh = CHF Bn`).

---

## 3. Simulation Math & Companion Models

### Sankey Flow Conservation (`src/engine/conservation.ts`)
For each institution $I \in \{\text{BVG}, \text{AHV}, \text{OKP}, \text{UVG\_EO\_FamZ}, \text{IV}, \text{EL\_Social}, \text{ALV}\}$:
- All link values are clamped to $\ge 0$ (links $\le 0.001$ CHF Bn are omitted).
- If $\sum \text{Inflows}(I) > \sum \text{Outflows}(I)$ (surplus): `Capital_Deficit -> I` is reduced toward `0` first, and any remaining surplus is routed to `I -> Reserves_Admin`.
- If $\sum \text{Outflows}(I) > \sum \text{Inflows}(I)$ (deficit): the exact gap is funded via `Capital_Deficit -> I`.

### Compenswiss AHV Reserve Roll-Forward (`src/engine/sankeyModel.ts`)
Starting from `CHF 44.6 Bn` at end-2025:
$$\text{Reserve}_{t+1} = \max\left(0,\ \text{Reserve}_t \cdot 1.06 + \text{AHV\_Reserves}_t - \text{AHV\_Drawdown}_t\right)$$

### 4-Year AI Displacement Stress Test (`src/engine/stressTest.ts`)
Calibrated to a `5,410,000` workforce base and `CHF 107,500` blended wage (`65% * 125k + 35% * 75k`):
- At `100%` effective intensity: `546,098` displaced jobs, `CHF 58.7 Bn` lost annual wages, `CHF 35.8 Bn` peak squeeze (Years 1–2), and `CHF 25.1 Bn/yr` permanent structural gap (Year 4+).

### Household & Workforce Lab (Tab 3)
- **BVG Cliff Calculator (`src/engine/bvgCalculator.ts`)**: Compares uninterrupted 2nd-pillar accumulation to age 65 against displacement-induced vested-account freeze vs. Portable BVG continuation.
- **Care & Safety Model (`src/engine/careSafetyModel.ts`)**: Models Obsan nursing demand vs. domestic graduates, Quereinstieg retraining grants, and SUVA / BG BAU exoskeleton safety savings.

---

## 4. Stateless Sharing & BI Export Interfaces

- **URL State (`src/engine/scenarioCodec.ts`)**: Serializes `ScenarioConfig` (`schemaVersion: 1`) into `#s=<lz-string>` with Zod validation on decode.
- **In-Browser DuckDB-WASM (`src/workers/duckdb.worker.ts`)**: Registers `flows.json` as `v_bi_annual_flows`, exports `helvetic_pact_flows.parquet`, and executes read-only SQL (`SELECT`, `WITH`, `PRAGMA`, `DESCRIBE`, `SHOW`, capped at 200 rows).
- **Neon PostgreSQL BI Views (`db/bi_views.sql`)**: Exposes `v_bi_annual_flows` (with `source_citation` and `source_url`) and `v_bi_kpis` for external BI dashboards.

Source: [`docs/diagrams/04-data-lineage-bi-pipeline.mmd`](./diagrams/04-data-lineage-bi-pipeline.mmd) · [`docs/diagrams/05-neon-database-erd.mmd`](./diagrams/05-neon-database-erd.mmd)
