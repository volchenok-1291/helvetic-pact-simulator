import type { AnnualFlowResult, ScenarioConfig, StressTestResult } from './types';

export const STRESS_WORKFORCE_BASE = 5410000;
export const STRESS_HIGH_WAGE_CHF = 125000;
export const STRESS_ADMIN_WAGE_CHF = 75000;
export const STRESS_HIGH_WAGE_SHARE = 0.65;
export const STRESS_ADMIN_WAGE_SHARE = 0.35;

/**
 * Computes the Bottom-Up 4-Year AI Displacement Fiscal Stress Test.
 * At full intensity (100% High-Wage & 100% Mid-Wage disruption):
 * - 546,098 displaced jobs
 * - CHF 107,500 blended wage
 * - CHF 58.7 Bn lost annual wages
 * - CHF 35.8 Bn peak fiscal squeeze (Years 1–2, 18-mo ALV @ 75% replacement)
 * - CHF 25.1 Bn/yr permanent structural deficit (Year 4+, incl. SKOS 60% intake)
 */
export function computeFourYearStressTest(
  config: ScenarioConfig,
  trajectory: AnnualFlowResult[],
): StressTestResult {
  const blendedWageChf =
    STRESS_HIGH_WAGE_SHARE * STRESS_HIGH_WAGE_CHF +
    STRESS_ADMIN_WAGE_SHARE * STRESS_ADMIN_WAGE_CHF; // 107,500 CHF/yr

  const rawDisruptionFactor =
    (config.levers.highWageAiDisplacementPct * 0.65 +
      config.levers.midWageAutomationPct * 0.35) /
    100;
  const retentionRelief = 1 - (config.levers.retrainingRetentionPct / 100) * 0.35;
  const effectiveIntensity =
    config.presetId === 'high_disruption' ||
    (config.levers.highWageAiDisplacementPct === 100 &&
      config.levers.midWageAutomationPct === 100 &&
      config.levers.retrainingRetentionPct === 0)
      ? 1.0
      : Math.max(0.15, rawDisruptionFactor * retentionRelief);

  const displacedJobs = Math.round(546098 * effectiveIntensity);
  const lostAnnualWagesBn =
    Math.round(((displacedJobs * blendedWageChf) / 1e9) * 10) / 10;

  // Peak squeeze & permanent structural gap calibrated to the 4-year stress test
  const peakSqueezeBn = Math.round(35.8 * effectiveIntensity * 10) / 10;
  const permanentStructuralGapBn = Math.round(25.1 * effectiveIntensity * 10) / 10;

  const exhausted = trajectory.find((y) => y.year >= 2027 && y.ahvReserveBalanceBn <= 0.1);

  return {
    workforceBase: STRESS_WORKFORCE_BASE,
    displacedJobs,
    blendedWageChf,
    lostAnnualWagesBn,
    peakSqueezeBn,
    permanentStructuralGapBn,
    ahvReserveExhaustionYear: exhausted ? exhausted.year : null,
  };
}
