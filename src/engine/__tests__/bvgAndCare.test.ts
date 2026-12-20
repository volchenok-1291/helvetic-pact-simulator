import { describe, expect, it } from 'vitest';
import { getThresholdForYear } from '../../data/statutoryThresholds';
import { calculateBvgCliff } from '../bvgCalculator';
import { calculateCareAndSafety } from '../careSafetyModel';

describe('BVG Pension Cliff & Nursing/Safety Models', () => {
  it('switches statutory BVG entry threshold and coordination deduction from 2026 to 2027', () => {
    expect(getThresholdForYear('bvg_entry_threshold', 2026)).toBe(22680);
    expect(getThresholdForYear('bvg_entry_threshold', 2027)).toBe(23040);
    expect(getThresholdForYear('bvg_coordination_deduction', 2026)).toBe(26460);
    expect(getThresholdForYear('bvg_coordination_deduction', 2027)).toBe(26880);
    expect(getThresholdForYear('bvg_min_interest_rate', 2026)).toBe(1.25);
    expect(getThresholdForYear('bvg_min_interest_rate', 2027)).toBe(2.0);
  });

  it('calculates Age-45 BVG pension cliff and Portable BVG recovery', () => {
    const result = calculateBvgCliff({
      displacementAge: 45,
      annualSalaryChf: 135000,
      currentBalanceChf: 220000,
      useSuperMandatory22: false,
      vestedReturnPct: 0.5,
      realFundReturnPct: 2.0,
      portableBvgEnabled: true,
      use2027Thresholds: true,
    });

    expect(result.coordinatedSalaryChf).toBe(135000 - 26880);
    expect(result.uninterruptedAt65Chf).toBeGreaterThan(result.displacedVestedAt65Chf);
    expect(result.capitalLossChf).toBeGreaterThan(300000);
    expect(result.recoveredByPortableChf).toBe(result.capitalLossChf);
  });

  it('computes Obsan 05/26 nursing gap and Suva 50% Präventionsprämie savings', () => {
    const care = calculateCareAndSafety({
      quereinstiegTrainees: 2500,
      cantonGrantMonthlyChf: 600,
      exoskeletonGrantPct: 50,
      adoptingFirmsPct: 40,
    });

    expect(care.obsanDemandLow).toBe(40182);
    expect(care.obsanDemandHigh).toBe(54972);
    expect(care.obsanDomesticGrads).toBe(22182);
    expect(care.age40RetentionPct).toBe(47.0);
    expect(care.suvaOccupationalCases).toBe(281162);
    expect(care.preventedCases).toBeGreaterThan(10000);
    expect(care.savedPayoutsMChf).toBeGreaterThan(50);
  });
});
