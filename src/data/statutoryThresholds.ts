import type { StatutoryThreshold } from '../engine/types';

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
    value: 23040,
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
    value: 26880,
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
    value: 2.0,
    unit: '%',
    notes: '2027 BVG mandatory minimum interest rate',
    sourceId: 'bsv-bvg',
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
