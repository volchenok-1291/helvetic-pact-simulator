import type { StatutoryThreshold } from '../engine/types';
import constants2027Json from './constants_2027.json';

export const CONSTANTS_2027 = {
  ...constants2027Json,
  // 20% of net income; verify final 2027 BSV indexation
  PILLAR_3A_SELF_EMPLOYED_MAX: constants2027Json.PILLAR_3A_SELF_EMPLOYED_MAX,
} as const;

export const STATUTORY_THRESHOLDS: StatutoryThreshold[] = [
  {
    paramKey: 'bvg_entry_threshold',
    effectiveFromYear: 2026,
    value: 22680,
    unit: 'CHF/yr',
    notes: '2026 BVG mandatory entry threshold',
    sourceId: 'bsv-bvg',
  },
  {
    paramKey: 'bvg_entry_threshold',
    effectiveFromYear: 2027,
    value: CONSTANTS_2027.BVG_ENTRY_THRESHOLD,
    unit: 'CHF/yr',
    notes: '2027 BVG mandatory entry threshold',
    sourceId: 'bsv-bvg',
  },
  {
    paramKey: 'bvg_coordination_deduction',
    effectiveFromYear: 2026,
    value: 26460,
    unit: 'CHF/yr',
    notes: '2026 BVG coordination deduction',
    sourceId: 'bsv-bvg',
  },
  {
    paramKey: 'bvg_coordination_deduction',
    effectiveFromYear: 2027,
    value: CONSTANTS_2027.BVG_COORD_DEDUCTION,
    unit: 'CHF/yr',
    notes: '2027 BVG coordination deduction',
    sourceId: 'bsv-bvg',
  },
  {
    paramKey: 'bvg_min_interest_rate',
    effectiveFromYear: 2026,
    value: 1.25,
    unit: '%',
    notes: '2026 BVG mandatory minimum interest rate',
    sourceId: 'bsv-bvg',
  },
  {
    paramKey: 'bvg_min_interest_rate',
    effectiveFromYear: 2027,
    value: CONSTANTS_2027.BVG_MIN_INTEREST_RATE * 100,
    unit: '%',
    notes: '2027 BVG mandatory minimum interest rate',
    sourceId: 'bsv-bvg',
  },
  {
    paramKey: 'bvg_upper_mandatory_limit',
    effectiveFromYear: 2027,
    value: CONSTANTS_2027.BVG_UPPER_MANDATORY_LIMIT,
    unit: 'CHF/yr',
    notes: '2027 BVG upper mandatory insured salary ceiling',
    sourceId: 'bsv-bvg',
  },
  {
    paramKey: 'bvg_max_coordinated_salary',
    effectiveFromYear: 2027,
    value: CONSTANTS_2027.BVG_MAX_COORDINATED_SALARY,
    unit: 'CHF/yr',
    notes: '2027 BVG maximum coordinated salary',
    sourceId: 'bsv-bvg',
  },
  {
    paramKey: 'bvg_min_coordinated_salary',
    effectiveFromYear: 2027,
    value: CONSTANTS_2027.BVG_MIN_COORDINATED_SALARY,
    unit: 'CHF/yr',
    notes: '2027 BVG minimum coordinated salary',
    sourceId: 'bsv-bvg',
  },
  {
    paramKey: 'pillar_3a_self_employed_max',
    effectiveFromYear: 2027,
    value: CONSTANTS_2027.PILLAR_3A_SELF_EMPLOYED_MAX,
    unit: 'CHF/yr',
    notes: '2027 Pillar 3a self-employed max (20% of net income; verify final 2027 BSV indexation)',
    sourceId: 'bsv-bvg',
  },
  {
    paramKey: 'ahv_max_annual_gross',
    effectiveFromYear: 2027,
    value: CONSTANTS_2027.AHV_MAX_ANNUAL_GROSS,
    unit: 'CHF/yr',
    notes: '2027 AHV max annual gross (CHF 2,560/mo x 13 months)',
    sourceId: 'bsv-el-2027',
  },
  {
    paramKey: 'el_living_needs_single',
    effectiveFromYear: 2027,
    value: CONSTANTS_2027.EL_LIVING_NEEDS_SINGLE,
    unit: 'CHF/yr',
    notes: '2027 EL living needs single',
    sourceId: 'bsv-el-2027',
  },
  {
    paramKey: 'el_living_needs_couple',
    effectiveFromYear: 2027,
    value: CONSTANTS_2027.EL_LIVING_NEEDS_COUPLE,
    unit: 'CHF/yr',
    notes: '2027 EL living needs couple',
    sourceId: 'bsv-el-2027',
  },
  {
    paramKey: 'el_rent_cap_single_r1',
    effectiveFromYear: 2027,
    value: CONSTANTS_2027.EL_RENT_CAP_SINGLE.region1,
    unit: 'CHF/yr',
    notes: '2027 EL rent cap single Region 1',
    sourceId: 'bsv-el-2027',
  },
  {
    paramKey: 'el_rent_cap_single_r2',
    effectiveFromYear: 2027,
    value: CONSTANTS_2027.EL_RENT_CAP_SINGLE.region2,
    unit: 'CHF/yr',
    notes: '2027 EL rent cap single Region 2',
    sourceId: 'bsv-el-2027',
  },
  {
    paramKey: 'el_rent_cap_single_r3',
    effectiveFromYear: 2027,
    value: CONSTANTS_2027.EL_RENT_CAP_SINGLE.region3,
    unit: 'CHF/yr',
    notes: '2027 EL rent cap single Region 3',
    sourceId: 'bsv-el-2027',
  },
  {
    paramKey: 'alv_insured_salary_cap',
    effectiveFromYear: 2026,
    value: 148200,
    unit: 'CHF/yr',
    notes: 'ALV 2.2% contribution and benefit cap',
    sourceId: 'bsv-contrib',
  },
  {
    paramKey: 'ahv_iv_eo_rate',
    effectiveFromYear: 2026,
    value: 10.6,
    unit: '%',
    notes: 'Uncapped AHV/IV/EO combined payroll contribution',
    sourceId: 'bsv-contrib',
  },
  {
    paramKey: 'ahv_non_employed_min',
    effectiveFromYear: 2026,
    value: 530,
    unit: 'CHF/yr',
    notes: 'Minimum annual AHV contribution for non-employed',
    sourceId: 'bsv-contrib',
  },
  {
    paramKey: 'skos_basic_need_monthly',
    effectiveFromYear: 2027,
    value: 1078,
    unit: 'CHF/mo',
    notes: '2027 SKOS basic subsistence before rent & OKP',
    sourceId: 'skos-2027',
  },
];

export function getThresholdForYear(
  paramKey: StatutoryThreshold['paramKey'],
  year: number,
): number {
  const candidates = STATUTORY_THRESHOLDS.filter(
    (t) => t.paramKey === paramKey && t.effectiveFromYear <= year,
  ).sort((a, b) => b.effectiveFromYear - a.effectiveFromYear);

  if (candidates.length > 0) {
    return candidates[0].value;
  }
  const fallback = STATUTORY_THRESHOLDS.find((t) => t.paramKey === paramKey);
  return fallback ? fallback.value : 0;
}
