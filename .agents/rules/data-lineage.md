---
trigger: model_decision
description: "Apply whenever editing database schemas, SQL migrations, seed datasets, simulation equations, or BI export views."
---

# Data Lineage & Conservation Invariants

1. **Source Provenance Required:** Every baseline parameter in `parameter_baselines` MUST have a non-null `data_type` (`official_actual`, `official_forecast`, `industry_study`, or `scenario_assumption`) and a non-null foreign key `source_id` referencing `sources` (`institution`, `document_title`, `published_date`, `data_vintage`, `url`). Populate all primary source URLs from `verified-sources.md` in the repository root.
2. **Strict Conservation of Flow:** For every simulated year (2025–2035) and every scenario, the sum of inflows into each of the 7 Swiss institutions (`BVG`, `AHV`, `OKP`, `UVG_EO_FamZ`, `IV`, `EL_Social`, `ALV`) MUST equal the sum of outflows from that institution within `0.01` CHF Bn tolerance, and `sum(Inputs) === sum(Outputs)`.
3. **Statutory Year Versioning:** Store statutory thresholds (e.g., BVG entry threshold CHF 22,680 in 2026 vs. CHF 23,040 in 2027; coordination deduction CHF 26,460 vs. CHF 26,880; min interest 1.25% vs. 2.00%; ALV cap CHF 148,200) with `effective_from_year` so historical and projected years use legally accurate rules.
4. **BI Star-Schema Views:** Maintain PostgreSQL views `v_bi_annual_flows` (tidy long format: `scenario_id`, `year`, `stage`, `source_node`, `target_node`, `chf_bn`, `source_citation`) and `v_bi_kpis` so Metabase, Apache Superset, and Looker Studio can connect without custom SQL joins.
5. **Sources & Data Lineage Map (Tab 5):** Generate an interactive, collapsible ECharts Tree (mind-map style) dynamically from `sources` and `parameter_baselines`, grouping all baseline inputs by `data_type` (Official Federal Statistics, Academic/Industry Studies, Citizen-Proposed Scenarios) with clickable external links to every primary source.
