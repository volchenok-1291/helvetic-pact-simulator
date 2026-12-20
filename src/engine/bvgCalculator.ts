import { getThresholdForYear } from '../data/statutoryThresholds';
import type { BvgCliffInput, BvgCliffResult, BvgProjectionPoint } from './types';

function getStatutoryCreditRate(age: number): number {
  if (age < 35) return 0.07;
  if (age < 45) return 0.1;
  if (age < 55) return 0.15;
  return 0.18;
}

/**
 * Projects 2nd-pillar BVG capital from displacementAge (default 45) to retirement age 65
 * comparing:
 * 1) Uninterrupted career
 * 2) Displaced worker parked in a 0.5% Freizügigkeitskonto (no new credits)
 * 3) Portable BVG Reform (continued credits + real fund return)
 */
export function calculateBvgCliff(input: BvgCliffInput): BvgCliffResult {
  const thresholdYear = input.use2027Thresholds ? 2027 : 2026;
  const entryThreshold = getThresholdForYear('bvg_entry_threshold', thresholdYear);
  const coordinationDeduction = getThresholdForYear('bvg_coordination_deduction', thresholdYear);

  const insuredSalary =
    input.annualSalaryChf >= entryThreshold
      ? Math.max(3600, input.annualSalaryChf - coordinationDeduction)
      : 0;

  const realRate = input.realFundReturnPct / 100;
  const vestedRate = input.vestedReturnPct / 100;

  let uninterrupted = input.currentBalanceChf;
  let displacedVested = input.currentBalanceChf;
  let portableBvg = input.currentBalanceChf;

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
    const annualCredit = insuredSalary * creditRate;

    uninterrupted = uninterrupted * (1 + realRate) + annualCredit;
    displacedVested = displacedVested * (1 + vestedRate);

    if (input.portableBvgEnabled) {
      portableBvg = portableBvg * (1 + realRate) + annualCredit;
    } else {
      portableBvg = displacedVested;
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
    coordinatedSalaryChf: insuredSalary,
  };
}
