import { describe, expect, it } from 'vitest';
import { clonePreset } from '../../data/presets';
import { formatChf, formatChfBn, formatNumber, type SupportedLang } from '../../i18n';
import { calculateBvgCliff } from '../bvgCalculator';
import { calculateCareAndSafety } from '../careSafetyModel';
import { verifyFlowConservation } from '../conservation';
import { computePolicyImpactForYear, computeWaterfallBridge } from '../policyEvents';
import { simulateTrajectory, simulateYearFlows } from '../sankeyModel';
import { decodeScenarioFromHash, parseScenarioJson } from '../scenarioCodec';

describe('QA Audit Invariants: Cross-Tab Parity, Hostile Boundaries & Resilience', () => {
  it('maintains 0.0 CHF Bn cross-tab parity between Tab 1 KPIs, Tab 1 Sankey columns, Tab 2 Trajectory, and Tab 4 Waterfall', () => {
    const presetIds = ['baseline', 'high_disruption', 'five_pillar', 'pact_2_0'] as const;

    for (const id of presetIds) {
      const config = clonePreset(id);
      const trajectory = simulateTrajectory(config);

      for (const tab2Year of trajectory) {
        const tab1Year = simulateYearFlows(config, tab2Year.year, tab2Year.ahvReserveBalanceBn);
        expect(tab1Year.totalVolumeBn).toBeCloseTo(tab2Year.totalVolumeBn, 1);

        const sumInputs = Object.values(tab1Year.inputs).reduce((a, b) => a + b, 0);
        const sumInst = Object.values(tab1Year.institutions).reduce((a, b) => a + b, 0);
        const sumOutputs = Object.values(tab1Year.outputs).reduce((a, b) => a + b, 0);

        expect(sumInputs).toBeCloseTo(tab1Year.totalVolumeBn, 0);
        expect(sumInst).toBeCloseTo(tab1Year.totalVolumeBn, 0);
        expect(sumOutputs).toBeCloseTo(tab1Year.totalVolumeBn, 0);
      }

      const impact2035 = computePolicyImpactForYear(config, 2035);
      const waterfall = computeWaterfallBridge(config, 2035);
      expect(waterfall.totalOffsetBn).toBeCloseTo(impact2035.totalYieldBn, 1);
    }
  });

  it('enforces Tab 1 Pact 2.0 slider (0%, 50%, 100%) ↔ Tab 4 Pact 2.0 offset parity with zero double-counting', () => {
    const cases = [
      { pct: 0, expectedOffset: 0.0 },
      { pct: 50, expectedOffset: 12.55 },
      { pct: 100, expectedOffset: 25.1 },
    ];

    for (const { pct, expectedOffset } of cases) {
      const config = clonePreset('pact_2_0');
      config.levers.pact2ExecutionPct = pct;
      const impact = computePolicyImpactForYear(config, 2035);
      const waterfall = computeWaterfallBridge(config, 2035);
      expect(impact.totalYieldBn).toBeCloseTo(expectedOffset, 2);
      expect(waterfall.totalOffsetBn).toBeCloseTo(expectedOffset, 1);
    }
  });

  it('survives hostile extreme slider & calculator boundaries with zero NaN, Infinity, or -0', () => {
    const minConfig = clonePreset('baseline');
    minConfig.levers = {
      highWageAiDisplacementPct: 0,
      midWageAutomationPct: 0,
      healthcareInflationPct: -20,
      corporateProfitCapturePct: 0,
      retrainingRetentionPct: 0,
      pact2ExecutionPct: 0,
    };

    const maxConfig = clonePreset('five_pillar');
    maxConfig.levers = {
      highWageAiDisplacementPct: 100,
      midWageAutomationPct: 100,
      healthcareInflationPct: 40,
      corporateProfitCapturePct: 100,
      retrainingRetentionPct: 100,
      pact2ExecutionPct: 100,
    };
    for (const ev of maxConfig.events) ev.enabled = true;
    maxConfig.events.push({
      id: 'hostile_custom',
      templateKey: 'custom',
      name: 'Hostile Custom +50 Bn',
      packageGroup: 'standalone',
      enabled: true,
      startYear: 2027,
      rateParam: 100,
      customYieldBn: 50,
      sourceId: 'scenario-5pillar',
    });

    for (const cfg of [minConfig, maxConfig]) {
      const traj = simulateTrajectory(cfg);
      for (const yr of traj) {
        expect(Number.isFinite(yr.totalVolumeBn)).toBe(true);
        expect(Object.is(yr.netFiscalGapBn, -0)).toBe(false);
        const check = verifyFlowConservation(yr.links, 0.01);
        expect(check.valid).toBe(true);
        for (const l of yr.links) {
          expect(Number.isFinite(l.value)).toBe(true);
          expect(l.value).toBeGreaterThan(0);
        }
      }
    }

    const bvgMin = calculateBvgCliff({
      displacementAge: 58,
      annualSalaryChf: 0,
      currentBalanceChf: 0,
      useSuperMandatory22: false,
      vestedReturnPct: 0,
      realFundReturnPct: 0,
      portableBvgEnabled: false,
      use2027Thresholds: false,
    });
    const bvgMax = calculateBvgCliff({
      displacementAge: 35,
      annualSalaryChf: 500000,
      currentBalanceChf: 2000000,
      useSuperMandatory22: true,
      vestedReturnPct: 2,
      realFundReturnPct: 2,
      portableBvgEnabled: true,
      use2027Thresholds: true,
    });
    expect(Number.isFinite(bvgMin.capitalLossChf)).toBe(true);
    expect(Number.isFinite(bvgMax.uninterruptedAt65Chf)).toBe(true);

    const careMin = calculateCareAndSafety({
      quereinstiegTrainees: 0,
      cantonGrantMonthlyChf: 500,
      exoskeletonGrantPct: 0,
      adoptingFirmsPct: 0,
    });
    const careMax = calculateCareAndSafety({
      quereinstiegTrainees: 15000,
      cantonGrantMonthlyChf: 1500,
      exoskeletonGrantPct: 100,
      adoptingFirmsPct: 100,
    });
    expect(Number.isFinite(careMin.annualIncomeShockChf)).toBe(true);
    expect(Number.isFinite(careMax.savedPayoutsMChf)).toBe(true);
  });

  it('never renders -0.0 or -0,0 in formatted Swiss currency or number helpers', () => {
    const langs: SupportedLang[] = ['en', 'fr', 'de', 'it', 'rm'];
    const tinyNegatives = [-0.004, -0.0001, -0];

    for (const lang of langs) {
      for (const val of tinyNegatives) {
        const chf = formatChf(val, lang, 0);
        const bn = formatChfBn(val, lang, 1);
        const num = formatNumber(val, lang, 1);
        expect(chf, `formatChf(${val}, ${lang}) -> ${chf}`).not.toMatch(/^-0([.,]0+)?\b|CHF\s*-0/);
        expect(bn, `formatChfBn(${val}, ${lang}) -> ${bn}`).not.toMatch(/^-0([.,]0+)?\s/);
        expect(num, `formatNumber(${val}, ${lang}) -> ${num}`).not.toMatch(/^-0([.,]0+)?$/);
      }
    }
  });

  it('handles malformed URL hashes and corrupted JSON gracefully without throwing', () => {
    expect(decodeScenarioFromHash('#s=corrupted_garbage_123')).toBeNull();
    expect(decodeScenarioFromHash('')).toBeNull();
    const badJson = parseScenarioJson('{not valid json');
    expect(badJson.ok).toBe(false);
    const badSchema = parseScenarioJson('{"schemaVersion":1,"presetId":"unknown"}');
    expect(badSchema.ok).toBe(false);
  });
});
