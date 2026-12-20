-- Helvetic Pact Simulator — BI Star-Schema Views
-- Projects cleanly from sankey_baseline_flows via scenario_key AS scenario_id
-- without requiring a foreign key to saved_scenarios.

CREATE OR REPLACE VIEW v_bi_annual_flows AS
SELECT
    f.scenario_key AS scenario_id,
    f.year,
    f.stage,
    f.source_node,
    f.target_node,
    f.chf_bn,
    CONCAT(s.institution, ' — ', s.document_title, ' (', s.data_vintage, ') [', s.url, ']') AS source_citation,
    s.data_type,
    s.url AS source_url
FROM sankey_baseline_flows f
INNER JOIN sources s ON f.source_id = s.id
ORDER BY f.scenario_key, f.year, f.stage, f.source_node, f.target_node;

CREATE OR REPLACE VIEW v_bi_kpis AS
SELECT
    f.scenario_key AS scenario_id,
    f.year,
    ROUND(SUM(CASE WHEN f.stage = 'input_to_institution' THEN f.chf_bn ELSE 0 END), 2) AS total_volume_bn,
    ROUND(SUM(CASE WHEN f.stage = 'input_to_institution' AND f.source_node = 'Payroll' THEN f.chf_bn ELSE 0 END), 2) AS payroll_bn,
    ROUND(
        100.0 * SUM(CASE WHEN f.stage = 'input_to_institution' AND f.source_node = 'Payroll' THEN f.chf_bn ELSE 0 END)
        / NULLIF(SUM(CASE WHEN f.stage = 'input_to_institution' THEN f.chf_bn ELSE 0 END), 0),
        2
    ) AS payroll_share_pct,
    ROUND(SUM(CASE WHEN f.stage = 'input_to_institution' AND f.source_node = 'Taxes_VAT' THEN f.chf_bn ELSE 0 END), 2) AS taxes_bn,
    ROUND(SUM(CASE WHEN f.stage = 'input_to_institution' AND f.source_node = 'Health_Prem' THEN f.chf_bn ELSE 0 END), 2) AS health_prem_bn,
    ROUND(SUM(CASE WHEN f.stage = 'input_to_institution' AND f.source_node = 'Capital_Deficit' THEN f.chf_bn ELSE 0 END), 2) AS capital_deficit_bn,
    ROUND(
        100.0 * SUM(CASE WHEN f.stage = 'input_to_institution' AND f.source_node = 'Capital_Deficit' THEN f.chf_bn ELSE 0 END)
        / NULLIF(SUM(CASE WHEN f.stage = 'input_to_institution' THEN f.chf_bn ELSE 0 END), 0),
        2
    ) AS capital_pressure_pct,
    ROUND(SUM(CASE WHEN f.stage = 'institution_to_output' AND f.target_node = 'Pensions' THEN f.chf_bn ELSE 0 END), 2) AS pensions_bn,
    ROUND(SUM(CASE WHEN f.stage = 'institution_to_output' AND f.target_node = 'Healthcare' THEN f.chf_bn ELSE 0 END), 2) AS healthcare_bn,
    ROUND(SUM(CASE WHEN f.stage = 'institution_to_output' AND f.target_node = 'Reserves_Admin' THEN f.chf_bn ELSE 0 END), 2) AS reserves_admin_bn
FROM sankey_baseline_flows f
GROUP BY f.scenario_key, f.year
ORDER BY f.scenario_key, f.year;
