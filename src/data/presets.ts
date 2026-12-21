import type { PresetId, ScenarioConfig, SurgicalPolicyModules } from '../engine/types';
import { createInitialEvents } from './policyTemplates';

export const DEFAULT_POLICY_MODULES: SurgicalPolicyModules = {
  autoArt46: false,
  coordMode: 'flat',
  alvBvgCreditRate: 0,
  vestedEquityDefault: false,
  subjektBudget: 0,
  coopBudget: 0,
};

export const PRESET_SCENARIOS: Record<Exclude<PresetId, 'custom'>, ScenarioConfig> = {
  baseline: {
    schemaVersion: 1,
    presetId: 'baseline',
    selectedYear: 2027,
    levers: {
      highWageAiDisplacementPct: 0,
      midWageAutomationPct: 0,
      healthcareInflationPct: 0,
      corporateProfitCapturePct: 0,
      retrainingRetentionPct: 0,
      pact2ExecutionPct: 0,
    },
    advanced: {
      use2027Thresholds: true,
      alvCapChf: 148200,
      skosIntakePct: 60,
      dcPowerTwh: 3.5,
    },
    policyModules: { ...DEFAULT_POLICY_MODULES },
    events: createInitialEvents([]),
  },
  high_disruption: {
    schemaVersion: 1,
    presetId: 'high_disruption',
    selectedYear: 2035,
    levers: {
      highWageAiDisplacementPct: 100,
      midWageAutomationPct: 100,
      healthcareInflationPct: 0,
      corporateProfitCapturePct: 0,
      retrainingRetentionPct: 0,
      pact2ExecutionPct: 0,
    },
    advanced: {
      use2027Thresholds: true,
      alvCapChf: 148200,
      skosIntakePct: 60,
      dcPowerTwh: 5.0,
    },
    policyModules: { ...DEFAULT_POLICY_MODULES },
    events: createInitialEvents([]),
  },
  five_pillar: {
    schemaVersion: 1,
    presetId: 'five_pillar',
    selectedYear: 2035,
    levers: {
      highWageAiDisplacementPct: 100,
      midWageAutomationPct: 100,
      healthcareInflationPct: 0,
      corporateProfitCapturePct: 0, // Kept 0 so Tab 4 Five-Pillar CIT capture never double-counts
      retrainingRetentionPct: 35,
      pact2ExecutionPct: 0,
    },
    advanced: {
      use2027Thresholds: true,
      alvCapChf: 148200,
      skosIntakePct: 60,
      dcPowerTwh: 3.5,
    },
    policyModules: { ...DEFAULT_POLICY_MODULES },
    events: createInitialEvents(['five_pillar']),
  },
  pact_2_0: {
    schemaVersion: 1,
    presetId: 'pact_2_0',
    selectedYear: 2035,
    levers: {
      highWageAiDisplacementPct: 100,
      midWageAutomationPct: 100,
      healthcareInflationPct: 0,
      corporateProfitCapturePct: 0,
      retrainingRetentionPct: 60,
      pact2ExecutionPct: 100, // Single source of truth driving Pact 2.0 Waves 1-3 in Tab 4
    },
    advanced: {
      use2027Thresholds: true,
      alvCapChf: 148200,
      skosIntakePct: 60,
      dcPowerTwh: 3.5,
    },
    policyModules: {
      autoArt46: true,
      coordMode: 'prorated',
      alvBvgCreditRate: 5,
      vestedEquityDefault: true,
      subjektBudget: 0.8,
      coopBudget: 0,
    },
    events: createInitialEvents(['pact_2_0']),
  },
};

export function clonePreset(presetId: Exclude<PresetId, 'custom'>): ScenarioConfig {
  return structuredClone(PRESET_SCENARIOS[presetId]);
}
