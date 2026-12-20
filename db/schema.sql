-- Helvetic Pact Simulator — Neon-Compatible PostgreSQL Schema
-- Idempotent DDL: safe to run repeatedly via `npm run db:sync`

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS sources (
    id TEXT PRIMARY KEY,
    institution TEXT NOT NULL,
    document_title TEXT NOT NULL,
    data_type TEXT NOT NULL CHECK (
        data_type IN ('official_actual', 'official_forecast', 'industry_study', 'scenario_assumption')
    ),
    lineage_group TEXT NOT NULL CHECK (
        lineage_group IN ('Official Federal/Cantonal', 'Academic/Industry Study', 'Citizen-Proposed Scenario')
    ),
    thematic_category TEXT NOT NULL,
    published_date DATE NOT NULL,
    data_vintage TEXT NOT NULL,
    key_figures TEXT NOT NULL,
    url TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS parameter_baselines (
    param_key TEXT PRIMARY KEY,
    category TEXT NOT NULL,
    label_en TEXT NOT NULL,
    value NUMERIC(14, 4) NOT NULL,
    unit TEXT NOT NULL,
    data_type TEXT NOT NULL CHECK (
        data_type IN ('official_actual', 'official_forecast', 'industry_study', 'scenario_assumption')
    ),
    source_id TEXT NOT NULL REFERENCES sources(id) ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS statutory_thresholds (
    id SERIAL PRIMARY KEY,
    param_key TEXT NOT NULL,
    effective_from_year INTEGER NOT NULL,
    value NUMERIC(14, 4) NOT NULL,
    unit TEXT NOT NULL,
    notes TEXT NOT NULL,
    source_id TEXT NOT NULL REFERENCES sources(id) ON UPDATE CASCADE,
    CONSTRAINT uq_statutory_param_year UNIQUE (param_key, effective_from_year)
);

CREATE TABLE IF NOT EXISTS sankey_baseline_flows (
    id SERIAL PRIMARY KEY,
    scenario_key TEXT NOT NULL CHECK (scenario_key IN ('baseline', 'high_disruption')),
    year INTEGER NOT NULL CHECK (year BETWEEN 2025 AND 2035),
    stage TEXT NOT NULL CHECK (stage IN ('input_to_institution', 'institution_to_output')),
    source_node TEXT NOT NULL,
    target_node TEXT NOT NULL,
    chf_bn NUMERIC(10, 3) NOT NULL CHECK (chf_bn >= 0),
    source_id TEXT NOT NULL REFERENCES sources(id) ON UPDATE CASCADE,
    CONSTRAINT uq_sankey_flow UNIQUE (scenario_key, year, stage, source_node, target_node)
);

CREATE TABLE IF NOT EXISTS policy_event_templates (
    event_key TEXT PRIMARY KEY,
    name_en TEXT NOT NULL,
    package_group TEXT NOT NULL CHECK (package_group IN ('five_pillar', 'pact_2_0', 'standalone')),
    default_start_year INTEGER NOT NULL CHECK (default_start_year BETWEEN 2026 AND 2035),
    formula_type TEXT NOT NULL,
    default_params JSONB NOT NULL,
    benchmark_yield_bn NUMERIC(10, 3) NOT NULL,
    data_type TEXT NOT NULL CHECK (
        data_type IN ('official_actual', 'official_forecast', 'industry_study', 'scenario_assumption')
    ),
    source_id TEXT NOT NULL REFERENCES sources(id) ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS saved_scenarios (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    preset_base TEXT NOT NULL,
    schema_version INTEGER NOT NULL DEFAULT 1,
    config_json JSONB NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_sankey_flows_scenario_year
    ON sankey_baseline_flows (scenario_key, year);

CREATE INDEX IF NOT EXISTS idx_param_baselines_source
    ON parameter_baselines (source_id);

CREATE INDEX IF NOT EXISTS idx_statutory_param
    ON statutory_thresholds (param_key, effective_from_year);
