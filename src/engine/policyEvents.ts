import type {
  PolicyEventConfig,
  ScenarioConfig,
  WaterfallStep,
} from './types';

export const STRESS_TEST_PERMANENT_GAP_BN = 25.1;

/**
 * Evaluates a single policy event's annual fiscal yield (CHF Bn/yr)
 * for a given target year and scenario configuration.
 *
 * Guardrail #1 (No Double-Counting):
 * - Helvetic Pact 2.0 Waves 1-3 (`pact2_wave1`, `pact2_wave2`, `pact2_wave3`)
 *   are driven by `config.levers.pact2ExecutionPct` (0-100) as single source of truth
 *   when enabled, OR scaled by their own rateParam if toggled individually.
 */
export function evaluatePolicyEventYieldBn(
  event: PolicyEventConfig,
  year: number,
  config: ScenarioConfig,
): number {
  if (!event.enabled || year < event.startYear) {
    return 0;
  }

  if (typeof event.customYieldBn === 'number') {
    return Math.max(0, event.customYieldBn);
  }

  switch (event.templateKey) {
    case 'five_pillar_vat':
      // +2.0 pp VAT * 3.6 Bn/pp = 7.2 Bn
      return Math.max(0, event.rateParam * 3.6);
    case 'five_pillar_cit':
      // +3.0 pp CIT * 1.7 Bn/pp = 5.1 Bn
      return Math.max(0, event.rateParam * 1.7);
    case 'five_pillar_compute_micro':
      // 100% = 5.4 Bn
      return Math.max(0, (event.rateParam / 100) * 5.4);
    case 'five_pillar_cit_capture':
      // 100% = 4.2 Bn
      return Math.max(0, (event.rateParam / 100) * 4.2);
    case 'five_pillar_cap_gains':
      // 15% = 3.2 Bn
      return Math.max(0, (event.rateParam / 15) * 3.2);
    case 'pact2_wave1': {
      const exec = (config.levers.pact2ExecutionPct / 100) * (event.rateParam / 100);
      return Math.max(0, exec * 5.8);
    }
    case 'pact2_wave2': {
      const exec = (config.levers.pact2ExecutionPct / 100) * (event.rateParam / 100);
      return Math.max(0, exec * 8.9);
    }
    case 'pact2_wave3': {
      const exec = (config.levers.pact2ExecutionPct / 100) * (event.rateParam / 100);
      return Math.max(0, exec * 10.4);
    }
    case 'dc_power_tax': {
      // TWh * CHF/kWh (1 TWh = 1e9 kWh = 1 Bn kWh -> TWh * CHF/kWh = CHF Bn)
      const twh = config.advanced.dcPowerTwh;
      return Math.max(0, twh * event.rateParam);
    }
    case 'maschv_safety_grant':
      return Math.max(0, (event.rateParam / 100) * 0.78);
    case 'nursing_safe_staffing':
      return Math.max(0, (event.rateParam / 100) * 0.65);
    default:
      return 0;
  }
}

/**
 * Computes total active policy event yields for a given year, separated by
 * fiscal revenue vs structural payroll/expenditure savings so Sankey flows
 * never double-count Tab 1 sliders and Tab 4 events.
 */
export function computePolicyImpactForYear(
  config: ScenarioConfig,
  year: number,
): {
  totalYieldBn: number;
  taxAndLevyBn: number;
  payrollAndSavingsBn: number;
  fivePillarCitCaptureActive: boolean;
} {
  let taxAndLevyBn = 0;
  let payrollAndSavingsBn = 0;
  let fivePillarCitCaptureActive = false;

  for (const ev of config.events) {
    const yieldBn = evaluatePolicyEventYieldBn(ev, year, config);
    if (yieldBn <= 0) continue;

    if (ev.templateKey === 'five_pillar_cit_capture') {
      fivePillarCitCaptureActive = true;
    }

    if (ev.packageGroup === 'pact_2_0' || ev.templateKey === 'maschv_safety_grant' || ev.templateKey === 'nursing_safe_staffing') {
      // Pact 2.0 Waves & care/safety mandates split between payroll retention/savings and sovereign/EBIT funding
      payrollAndSavingsBn += yieldBn * 0.45;
      taxAndLevyBn += yieldBn * 0.55;
    } else {
      taxAndLevyBn += yieldBn;
    }
  }

  return {
    totalYieldBn: Math.round((taxAndLevyBn + payrollAndSavingsBn) * 1000) / 1000,
    taxAndLevyBn: Math.round(taxAndLevyBn * 1000) / 1000,
    payrollAndSavingsBn: Math.round(payrollAndSavingsBn * 1000) / 1000,
    fivePillarCitCaptureActive,
  };
}

/**
 * Computes the Tab 4 Waterfall Bridge starting from the 4-year stress-test
 * permanent structural deficit (-25.1 Bn) and stacking all active policy events
 * as of 2035 (or a selected horizon year).
 */
export function computeWaterfallBridge(
  config: ScenarioConfig,
  horizonYear = 2035,
): {
  steps: WaterfallStep[];
  startingGapBn: number;
  totalOffsetBn: number;
  remainingGapBn: number;
} {
  const startingGapBn = -STRESS_TEST_PERMANENT_GAP_BN;
  let cumulative = startingGapBn;

  const steps: WaterfallStep[] = [
    {
      id: 'stress_gap_start',
      label: '4-Yr Stress-Test Permanent Gap',
      valueBn: startingGapBn,
      cumulativeBn: cumulative,
      kind: 'start',
      sourceId: 'efv-budget-2027',
    },
  ];

  let totalOffsetBn = 0;
  const activeEvents = config.events
    .filter((e) => e.enabled)
    .sort((a, b) => a.startYear - b.startYear);

  for (const ev of activeEvents) {
    const yieldBn = Math.round(evaluatePolicyEventYieldBn(ev, horizonYear, config) * 100) / 100;
    if (yieldBn <= 0) continue;
    cumulative = Math.round((cumulative + yieldBn) * 100) / 100;
    totalOffsetBn = Math.round((totalOffsetBn + yieldBn) * 100) / 100;
    steps.push({
      id: ev.id,
      label: ev.name,
      valueBn: yieldBn,
      cumulativeBn: cumulative,
      kind: 'policy',
      packageGroup: ev.packageGroup,
      sourceId: ev.sourceId,
    });
  }

  const remainingGapBn = Math.round(cumulative * 100) / 100;
  steps.push({
    id: 'remaining_gap_end',
    label: 'Remaining Structural Gap',
    valueBn: remainingGapBn,
    cumulativeBn: remainingGapBn,
    kind: 'end',
    sourceId: 'efv-budget-2027',
  });

  return {
    steps,
    startingGapBn,
    totalOffsetBn,
    remainingGapBn,
  };
}
