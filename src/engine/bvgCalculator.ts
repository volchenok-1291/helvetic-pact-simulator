import { CONSTANTS_2027, getThresholdForYear } from '../data/statutoryThresholds';
import type {
  BvgCliffInput,
  BvgCliffResult,
  BvgProjectionPoint,
  InsuredSalaryInput,
} from './types';

function getStatutoryCreditRate(age: number): number {
  if (age < 35) return 0.07;
  if (age < 45) return 0.1;
  if (age < 55) return 0.15;
  return 0.18;
}

/**
 * Computes effective BVG-eligible income for single or multi-job workers.
 * Under Art. 46 BVG opt-in (autoArt46 = false), fragmented multi-job workers
 * only aggregate ~45% of combined gross income across employers.
 * Automatic Art. 46 aggregation via AHV-Ausgleichskasse captures 100% of gross income
 * for individual eligibility calculation (95% macro uptake).
 */
export function calcEffectiveIncome(
  grossIncome: number,
  jobsCount: number,
  autoArt46: boolean,
): number {
  const safeGross = Math.max(0, grossIncome);
  const safeJobs = Math.max(1, jobsCount);
  if (safeJobs > 1 && !autoArt46) {
    return Math.round(safeGross * Math.min(1, 1.35 / safeJobs));
  }
  return Math.round(safeGross);
}

/**
 * Computes coordinated/insured BVG salary using 2027 (or 2026) Swiss statutory thresholds,
 * Art. 46 multi-job aggregation, and coordination deduction formula ('flat' | 'prorated' | 'percent20').
 */
export function calcInsuredSalary(input: InsuredSalaryInput): number {
  const use2027 = input.use2027Thresholds ?? true;
  const entryThreshold = use2027
    ? CONSTANTS_2027.BVG_ENTRY_THRESHOLD
    : getThresholdForYear('bvg_entry_threshold', 2026);
  const coordBase = use2027
    ? CONSTANTS_2027.BVG_COORD_DEDUCTION
    : getThresholdForYear('bvg_coordination_deduction', 2026);
  const minCoord = use2027 ? CONSTANTS_2027.BVG_MIN_COORDINATED_SALARY : 3780;
  const upperLimit = CONSTANTS_2027.BVG_UPPER_MANDATORY_LIMIT;
  const maxCoord = CONSTANTS_2027.BVG_MAX_COORDINATED_SALARY;

  const jobsCount = Math.max(1, input.jobsCount ?? 1);
  const pensum = Math.min(1, Math.max(0.1, input.pensum ?? 1));
  const effectiveIncome = calcEffectiveIncome(input.grossIncome, jobsCount, input.autoArt46);

  if (effectiveIncome < entryThreshold) {
    return 0;
  }

  let coord = coordBase;
  if (input.coordMode === 'prorated') {
    coord = coordBase * pensum;
  } else if (input.coordMode === 'percent20') {
    coord = 0.2 * effectiveIncome;
  }

  if (input.capMandatory ?? true) {
    const base = Math.min(effectiveIncome, upperLimit) - coord;
    return Math.round(Math.min(maxCoord, Math.max(minCoord, base)));
  }

  return Math.round(Math.max(minCoord, effectiveIncome - coord));
}

/**
 * Projects 2nd-pillar BVG capital from displacementAge (default 45) to retirement age 65
 * comparing:
 * 1) Uninterrupted career
 * 2) Displaced worker parked in a vested-benefits account (0.75% cash vs 4.5% equity default)
 * 3) Surgical BVG Portability Reform (Art. 46 aggregation, coordination mode, ALV/retraining credits, equity default)
 */
export function calculateBvgCliff(input: BvgCliffInput): BvgCliffResult {
  const jobsCount = Math.max(1, input.jobsCount ?? 1);
  const pensum = Math.min(1, Math.max(0.1, input.pensum ?? 1));
  const autoArt46 = input.autoArt46 ?? false;
  const coordMode = input.coordMode ?? 'flat';
  const alvBvgCreditRate = Math.min(10, Math.max(0, input.alvBvgCreditRate ?? 0)) / 100;

  const uninterruptedInsured = calcInsuredSalary({
    grossIncome: input.annualSalaryChf,
    jobsCount: 1,
    pensum: 1,
    autoArt46: true,
    coordMode: 'flat',
    use2027Thresholds: input.use2027Thresholds,
    capMandatory: false,
  });

  const surgicalInsured = calcInsuredSalary({
    grossIncome: input.annualSalaryChf,
    jobsCount,
    pensum,
    autoArt46,
    coordMode,
    use2027Thresholds: input.use2027Thresholds,
    capMandatory: false,
  });

  const realRate = Math.max(0, input.realFundReturnPct / 100);
  const vestedRate =
    input.vestedEquityDefault !== undefined
      ? input.vestedEquityDefault
        ? 0.045
        : 0.0075
      : Math.max(0, input.vestedReturnPct / 100);

  let uninterrupted = Math.max(0, input.currentBalanceChf);
  let displacedVested = Math.max(0, input.currentBalanceChf);
  let portableBvg = Math.max(0, input.currentBalanceChf);

  const points: BvgProjectionPoint[] = [
    {
      age: input.displacementAge,
      uninterruptedChf: Math.round(uninterrupted),
      displacedVestedChf: Math.round(displacedVested),
      portableBvgChf: Math.round(portableBvg),
    },
  ];

  for (let age = input.displacementAge + 1; age <= 65; age += 1) {
    const creditRate = input.useSuperMandatory22 ? 0.22 : getStatutoryCreditRate(age - 1);
    const annualCredit = uninterruptedInsured * creditRate;

    uninterrupted = uninterrupted * (1 + realRate) + annualCredit;
    // Baseline displaced worker remains on 0.75% cash vested account (or explicit legacy vestedReturnPct)
    const baselineVestedRate =
      input.vestedEquityDefault !== undefined ? 0.0075 : vestedRate;
    displacedVested = displacedVested * (1 + baselineVestedRate);

    if (input.portableBvgEnabled === true) {
      portableBvg = portableBvg * (1 + realRate) + annualCredit;
    } else {
      // Surgical reform path:
      // - Vested account earns 4.5% equity default (when vestedEquityDefault=true) or 0.75% cash
      // - First 2 years (ALV / retraining pivot) add alvBvgCreditRate * surgicalInsured
      // - Subsequent re-employment years reflect Art. 46 aggregation & coordination deduction mode
      const yearsSinceDisp = age - input.displacementAge;
      const transitionCredit =
        yearsSinceDisp <= 2
          ? surgicalInsured * alvBvgCreditRate
          : surgicalInsured * (autoArt46 || coordMode !== 'flat' ? creditRate * 0.75 : 0);
      const reformYield = input.vestedEquityDefault ? 0.045 : vestedRate;
      portableBvg = portableBvg * (1 + reformYield) + transitionCredit;
    }

    points.push({
      age,
      uninterruptedChf: Math.round(uninterrupted),
      displacedVestedChf: Math.round(displacedVested),
      portableBvgChf: Math.round(portableBvg),
    });
  }

  const last = points[points.length - 1];
  const capitalLossChf = Math.max(0, last.uninterruptedChf - last.displacedVestedChf);
  const recoveredByPortableChf = Math.max(0, last.portableBvgChf - last.displacedVestedChf);
  const annualAnnuityLossChf = Math.round(capitalLossChf * 0.068);

  return {
    points,
    uninterruptedAt65Chf: last.uninterruptedChf,
    displacedVestedAt65Chf: last.displacedVestedChf,
    portableBvgAt65Chf: last.portableBvgChf,
    capitalLossChf,
    recoveredByPortableChf,
    annualAnnuityLossChf,
    coordinatedSalaryChf:
      input.portableBvgEnabled !== undefined && input.autoArt46 === undefined
        ? uninterruptedInsured
        : surgicalInsured,
  };
}
