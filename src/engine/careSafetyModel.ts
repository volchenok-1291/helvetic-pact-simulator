import type { CareSafetyInput, CareSafetyResult } from './types';

export const OBSAN_DEMAND_LOW = 40182;
export const OBSAN_DEMAND_HIGH = 54972;
export const OBSAN_DOMESTIC_GRADS = 22182;
export const OBSAN_AGE40_RETENTION_PCT = 47.0;
export const SUVA_OCCUPATIONAL_CASES = 281162;
export const SUVA_OCCUPATIONAL_PAYOUTS_BN = 1.79;
export const MEDIAN_MONTHLY_WAGE_CHF = 7024;

/**
 * Computes Obsan 05/26 nursing shortage metrics, Quereinstieg adult retraining
 * income shock, and Suva 50% Präventionsprämie occupational injury ROI.
 */
export function calculateCareAndSafety(input: CareSafetyInput): CareSafetyResult {
  const demandMid = Math.round((OBSAN_DEMAND_LOW + OBSAN_DEMAND_HIGH) / 2);
  const obsanGapMidpoint = Math.max(
    0,
    demandMid - OBSAN_DOMESTIC_GRADS - input.quereinstiegTrainees,
  );

  // Annual income shock for an adult trainee switching from median wage (7,024/mo)
  // to Canton ZH training grant (500-700/mo) + 25% part-time shift allowance (~1,600/mo)
  const monthlySupport = input.cantonGrantMonthlyChf + 1600;
  const annualIncomeShockChf = Math.max(
    0,
    (MEDIAN_MONTHLY_WAGE_CHF - monthlySupport) * 12,
  );

  // Exoskeletons & cobots (BG BAU 50% benchmark) reduce musculoskeletal & handling claims
  // ~35% of occupational cases are ergonomic/handling; grant match scales adoption effectiveness
  const effectiveness =
    (input.exoskeletonGrantPct / 100) * (input.adoptingFirmsPct / 100) * 0.28;
  const preventedCases = Math.round(SUVA_OCCUPATIONAL_CASES * effectiveness);
  const savedPayoutsMChf =
    Math.round(SUVA_OCCUPATIONAL_PAYOUTS_BN * 1000 * effectiveness * 10) / 10;

  return {
    obsanDemandLow: OBSAN_DEMAND_LOW,
    obsanDemandHigh: OBSAN_DEMAND_HIGH,
    obsanDomesticGrads: OBSAN_DOMESTIC_GRADS,
    obsanGapMidpoint,
    age40RetentionPct: OBSAN_AGE40_RETENTION_PCT,
    annualIncomeShockChf,
    suvaOccupationalCases: SUVA_OCCUPATIONAL_CASES,
    suvaOccupationalPayoutsBn: SUVA_OCCUPATIONAL_PAYOUTS_BN,
    preventedCases,
    savedPayoutsMChf,
  };
}
