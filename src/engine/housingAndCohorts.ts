import type {
  CohortDefinition,
  CohortExposureResult,
  CohortExposureRow,
  HousingHorizon,
  HousingImpactInput,
  HousingImpactResult,
  SurgicalPolicyModules,
} from './types';

function round4(val: number): number {
  const r = Math.round(val * 10000) / 10000;
  return Object.is(r, -0) ? 0 : r;
}

/**
 * 6-Cohort Household Exposure Matrix (weights sum strictly to 1.00).
 * Replaces uniform 100% BVG shortfall and EL risk assumptions across displaced workers.
 */
export const COHORT_MATRIX: readonly CohortDefinition[] = [
  {
    id: 'mid_career_renters',
    weight: 0.35,
    baseBvgMult: 1.0,
    rentMult: 1.0,
  },
  {
    id: 'fragmented_gig_pivots',
    weight: 0.2,
    baseBvgMult: 1.15,
    rentMult: 0.9,
  },
  {
    id: 'locked_out_graduates',
    weight: 0.15,
    baseBvgMult: 0.6,
    rentMult: 1.0,
  },
  {
    id: 'late_career',
    weight: 0.1,
    baseBvgMult: 0.3,
    rentMult: 0.5,
  },
  {
    id: 'homeowners',
    weight: 0.12,
    baseBvgMult: 0.8,
    rentMult: 0.15,
  },
  {
    id: 'freelance_and_coop_tenants',
    weight: 0.08,
    baseBvgMult: 0.2,
    rentMult: 0.2,
  },
];

/**
 * Evaluates Housing Shield Split (Subjektförderung vs. Objektförderung):
 * - Subjektförderung: 0-year lag, 95% targeting efficiency.
 * - Objektförderung (Cooperatives): 10-15 year construction ramp
 *   (coopMaturity = clamp((yearsElapsed - 5) / 10, 0, 1)), 60% effective targeting
 *   (40% middle-class lock-in leakage), and 35% cantonal land-lease opportunity cost.
 */
export function calcHousingImpact(input: HousingImpactInput): HousingImpactResult {
  const subjektBudget = Math.max(0, input.subjektBudget);
  const coopBudget = Math.max(0, input.coopBudget);
  const coopMaturity = round4(Math.min(1, Math.max(0, (input.yearsElapsed - 5) / 10)));

  const subjektEffectiveRelief = round4(subjektBudget * 0.95);
  const coopEffectiveRelief = round4(coopBudget * coopMaturity * 0.6);
  const coopOpportunityCost = round4(coopBudget * 0.35);
  const totalEffectiveRelief = round4(subjektEffectiveRelief + coopEffectiveRelief);
  const netFiscalCost = round4(subjektBudget + coopBudget + coopOpportunityCost);

  return {
    coopMaturity,
    subjektEffectiveRelief,
    coopEffectiveRelief,
    totalEffectiveRelief,
    coopOpportunityCost,
    netFiscalCost,
  };
}

/**
 * Routes displaced workers across the 6-cohort exposure matrix and computes
 * weighted BVG exposure, rent exposure, multi-job uptake (15% vs 95%),
 * and delayed Supplementary Benefits (EL) savings in CHF Bn/yr.
 */
export function calcCohortExposure(params: {
  displacedJobs: number;
  policyModules: SurgicalPolicyModules;
  yearsElapsed: number;
}): CohortExposureResult {
  const { displacedJobs, policyModules, yearsElapsed } = params;
  const safeJobs = Math.max(0, displacedJobs);
  const gigReformActive =
    policyModules.autoArt46 && policyModules.coordMode !== 'flat';

  let aggregateBvgExposure = 0;
  let aggregateRentExposure = 0;

  const rows: CohortExposureRow[] = COHORT_MATRIX.map((cohort) => {
    const bvgMult =
      cohort.id === 'fragmented_gig_pivots' && gigReformActive
        ? 0.65
        : cohort.baseBvgMult;
    aggregateBvgExposure += cohort.weight * bvgMult;
    aggregateRentExposure += cohort.weight * cohort.rentMult;

    return {
      id: cohort.id,
      weight: cohort.weight,
      workers: Math.round(safeJobs * cohort.weight),
      bvgMult,
      rentMult: cohort.rentMult,
    };
  });

  const housing = calcHousingImpact({
    yearsElapsed,
    subjektBudget: policyModules.subjektBudget,
    coopBudget: policyModules.coopBudget,
  });

  // Effective housing relief reduces EL rent-cap overflow weighted by cohort rent exposure.
  // BVG portability & ALV credits reduce delayed old-age EL poverty spillover.
  const bvgMitigationShare =
    (policyModules.autoArt46 ? 0.12 : 0) +
    (policyModules.coordMode !== 'flat' ? 0.08 : 0) +
    (policyModules.alvBvgCreditRate / 10) * 0.15 +
    (policyModules.vestedEquityDefault ? 0.1 : 0);

  const housingElOffsetBn =
    housing.totalEffectiveRelief * aggregateRentExposure * 0.42;
  const bvgElOffsetBn =
    (safeJobs / 546098) * aggregateBvgExposure * bvgMitigationShare * 0.85;

  return {
    rows,
    aggregateBvgExposure: round4(aggregateBvgExposure),
    aggregateRentExposure: round4(aggregateRentExposure),
    multiJobUptakePct: policyModules.autoArt46 ? 95 : 15,
    delayedElSavingsBn: round4(Math.max(0, housingElOffsetBn + bvgElOffsetBn)),
  };
}

/**
 * UX Guardrail: returns true when the user increases coopBudget > 0 while
 * viewing the 2027-2030 short-term shock absorption horizon.
 */
export function shouldShowConstructionLagAlert(
  horizon: HousingHorizon,
  coopBudget: number,
): boolean {
  return horizon === '2027_2030' && coopBudget > 0;
}
