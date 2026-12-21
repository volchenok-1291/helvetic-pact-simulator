import {
  ANCHOR_FLOWS_2025,
  ANCHOR_FLOWS_2026,
  ANCHOR_FLOWS_2027,
  ANCHOR_FLOWS_2035_BASELINE,
  ANCHOR_FLOWS_2035_HIGH_DISRUPTION,
} from '../data/baselines';
import { balanceAndClampLinks, computeInstitutionBalances } from './conservation';
import { calcCohortExposure, calcHousingImpact } from './housingAndCohorts';
import { computePolicyImpactForYear } from './policyEvents';
import type {
  AnnualFlowResult,
  InputNodeId,
  InstitutionNodeId,
  OutputNodeId,
  SankeyLink,
  ScenarioConfig,
} from './types';

function interpolateLinks(
  linksA: SankeyLink[],
  linksB: SankeyLink[],
  t: number,
): SankeyLink[] {
  const mapA = new Map<string, SankeyLink>();
  const mapB = new Map<string, SankeyLink>();

  for (const l of linksA) {
    mapA.set(`${l.stage}|${l.source}|${l.target}`, l);
  }
  for (const l of linksB) {
    mapB.set(`${l.stage}|${l.source}|${l.target}`, l);
  }

  const allKeys = new Set([...mapA.keys(), ...mapB.keys()]);
  const result: SankeyLink[] = [];

  for (const key of allKeys) {
    const a = mapA.get(key);
    const b = mapB.get(key);
    const ref = a ?? b!;
    const valA = a ? a.value : 0;
    const valB = b ? b.value : 0;
    const val = valA + (valB - valA) * t;
    if (val > 0.0001) {
      result.push({
        stage: ref.stage,
        source: ref.source,
        target: ref.target,
        value: val,
        sourceId: ref.sourceId,
      });
    }
  }

  return result;
}

/**
 * Computes the reconciled 3-column Sankey flow state for any year (2025–2035)
 * and any ScenarioConfig, guaranteeing zero double-counting and strict
 * per-institution flow conservation with non-negative link clamping.
 */
export function simulateYearFlows(
  config: ScenarioConfig,
  year: number,
  runningAhvReserveBn = 44.6,
): AnnualFlowResult {
  let baseLinks: SankeyLink[];

  if (year <= 2025) {
    baseLinks = ANCHOR_FLOWS_2025.map((l) => ({ ...l }));
  } else if (year === 2026) {
    baseLinks = ANCHOR_FLOWS_2026.map((l) => ({ ...l }));
  } else if (year === 2027) {
    baseLinks = ANCHOR_FLOWS_2027.map((l) => ({ ...l }));
  } else {
    const t = Math.min(1, Math.max(0, (year - 2027) / 8));
    // Weighted disruption factor combines High-Wage AI (65%) and Mid-Wage Automation (35%)
    const disruptionWeight =
      (config.levers.highWageAiDisplacementPct * 0.65 +
        config.levers.midWageAutomationPct * 0.35) /
      100;

    // Retraining/Retention boost mitigates up to 40% of disruption surge
    const retentionMitigation = 1 - (config.levers.retrainingRetentionPct / 100) * 0.4;
    const effectiveDisruption = Math.max(0, Math.min(1, disruptionWeight * retentionMitigation));

    const end2035Links = interpolateLinks(
      ANCHOR_FLOWS_2035_BASELINE,
      ANCHOR_FLOWS_2035_HIGH_DISRUPTION,
      effectiveDisruption,
    );
    baseLinks = interpolateLinks(ANCHOR_FLOWS_2027, end2035Links, t);
  }

  // Apply post-2026 structural deltas (Healthcare inflation, Standalone Corporate Capture, Tab 4 Policy Events)
  if (year >= 2027) {
    const phaseIn = Math.min(1, Math.max(0, (year - 2026) / 9));

    // 1. Healthcare Cost Inflation slider (-20% to +40% on OKP Healthcare growth)
    if (config.levers.healthcareInflationPct !== 0) {
      const hcScale = 1 + (config.levers.healthcareInflationPct / 100) * 0.35 * phaseIn;
      for (const link of baseLinks) {
        if (link.stage === 'institution_to_output' && link.source === 'OKP' && link.target === 'Healthcare') {
          link.value = Math.max(0, link.value * hcScale);
        }
        if (link.stage === 'input_to_institution' && link.target === 'OKP' && link.source === 'Health_Prem') {
          link.value = Math.max(0, link.value * (1 + (hcScale - 1) * 0.8));
        }
        if (link.stage === 'input_to_institution' && link.target === 'OKP' && link.source === 'Taxes_VAT') {
          link.value = Math.max(0, link.value * (1 + (hcScale - 1) * 0.2));
        }
      }
    }

    // 2. Policy Events from Tab 4 (including Pact 2.0 Waves 1-3 driven by Tab 1 pact2ExecutionPct)
    const policyImpact = computePolicyImpactForYear(config, year);

    // 3. Standalone Corporate Profit Capture (ONLY when Five-Pillar CIT Capture event is not active — Guardrail #1)
    const standaloneCaptureBn = policyImpact.fivePillarCitCaptureActive
      ? 0
      : (config.levers.corporateProfitCapturePct / 100) * 4.2 * phaseIn;

    const totalTaxOffsetBn = policyImpact.taxAndLevyBn + standaloneCaptureBn;
    const totalPayrollRecoveryBn = policyImpact.payrollAndSavingsBn;

    // 4. Housing Shield Split (Subjekt vs Objekt) & 6-Cohort Delayed EL Savings
    const pm = config.policyModules;
    if (pm && (pm.subjektBudget > 0 || pm.coopBudget > 0)) {
      const yearsElapsed = Math.max(0, year - 2027);
      const housing = calcHousingImpact({
        yearsElapsed,
        subjektBudget: pm.subjektBudget,
        coopBudget: pm.coopBudget,
      });
      const rawDisruption =
        (config.levers.highWageAiDisplacementPct * 0.65 +
          config.levers.midWageAutomationPct * 0.35) /
        100;
      const cohort = calcCohortExposure({
        displacedJobs: Math.round(546098 * rawDisruption),
        policyModules: pm,
        yearsElapsed,
      });

      if (housing.netFiscalCost > 0) {
        const taxElLink = baseLinks.find(
          (l) =>
            l.stage === 'input_to_institution' &&
            l.source === 'Taxes_VAT' &&
            l.target === 'EL_Social',
        );
        if (taxElLink) {
          taxElLink.value += housing.netFiscalCost;
        } else {
          baseLinks.push({
            stage: 'input_to_institution',
            source: 'Taxes_VAT',
            target: 'EL_Social',
            value: housing.netFiscalCost,
            sourceId: 'swiss-econ-housing-2026',
          });
        }

        const elOutLink = baseLinks.find(
          (l) =>
            l.stage === 'institution_to_output' &&
            l.source === 'EL_Social' &&
            l.target === 'Social_EL',
        );
        const elReserveLink = baseLinks.find(
          (l) =>
            l.stage === 'institution_to_output' &&
            l.source === 'EL_Social' &&
            l.target === 'Reserves_Admin',
        );

        const netSocialOutDelta = Math.max(
          0,
          housing.totalEffectiveRelief - cohort.delayedElSavingsBn,
        );
        const remainderToAdmin = Math.max(
          0,
          housing.netFiscalCost - netSocialOutDelta,
        );

        if (elOutLink) {
          elOutLink.value += netSocialOutDelta;
        }
        if (elReserveLink) {
          elReserveLink.value += remainderToAdmin;
        } else if (remainderToAdmin > 0.0001) {
          baseLinks.push({
            stage: 'institution_to_output',
            source: 'EL_Social',
            target: 'Reserves_Admin',
            value: remainderToAdmin,
            sourceId: 'swiss-econ-housing-2026',
          });
        }
      }
    }

    if (totalTaxOffsetBn > 0) {
      // Distribute tax/levy offset across AHV (72%), EL_Social (12%), ALV (10%), IV (6%)
      const allocations: Array<{ inst: InstitutionNodeId; share: number }> = [
        { inst: 'AHV', share: 0.72 },
        { inst: 'EL_Social', share: 0.12 },
        { inst: 'ALV', share: 0.10 },
        { inst: 'IV', share: 0.06 },
      ];
      for (const { inst, share } of allocations) {
        const addBn = totalTaxOffsetBn * share;
        const taxLink = baseLinks.find(
          (l) => l.stage === 'input_to_institution' && l.source === 'Taxes_VAT' && l.target === inst,
        );
        if (taxLink) {
          taxLink.value += addBn;
        } else {
          baseLinks.push({
            stage: 'input_to_institution',
            source: 'Taxes_VAT',
            target: inst,
            value: addBn,
            sourceId: 'scenario-5pillar',
          });
        }
      }
    }

    if (totalPayrollRecoveryBn > 0) {
      // Recover payroll into AHV (65%), BVG (25%), ALV (10%)
      const allocations: Array<{ inst: InstitutionNodeId; share: number }> = [
        { inst: 'AHV', share: 0.65 },
        { inst: 'BVG', share: 0.25 },
        { inst: 'ALV', share: 0.10 },
      ];
      for (const { inst, share } of allocations) {
        const addBn = totalPayrollRecoveryBn * share;
        const payLink = baseLinks.find(
          (l) => l.stage === 'input_to_institution' && l.source === 'Payroll' && l.target === inst,
        );
        if (payLink) {
          payLink.value += addBn;
        }
      }
    }
  }

  // Enforce strict non-negative clamping & per-institution conservation (Guardrail #2)
  const balancedLinks = balanceAndClampLinks(baseLinks);
  const institutionBalances = computeInstitutionBalances(balancedLinks);

  const inputs: Record<InputNodeId, number> = {
    Payroll: 0,
    Taxes_VAT: 0,
    Health_Prem: 0,
    Capital_Deficit: 0,
  };
  const institutions: Record<InstitutionNodeId, number> = {
    BVG: 0,
    AHV: 0,
    OKP: 0,
    UVG_EO_FamZ: 0,
    IV: 0,
    EL_Social: 0,
    ALV: 0,
  };
  const outputs: Record<OutputNodeId, number> = {
    Pensions: 0,
    Healthcare: 0,
    Reserves_Admin: 0,
    Fam_Acc_EO: 0,
    Disability: 0,
    Social_EL: 0,
    Unemployment: 0,
  };

  for (const l of balancedLinks) {
    if (l.stage === 'input_to_institution') {
      inputs[l.source as InputNodeId] += l.value;
      institutions[l.target as InstitutionNodeId] += l.value;
    } else {
      outputs[l.target as OutputNodeId] += l.value;
    }
  }

  const totalVolumeBn = Math.round(
    Object.values(inputs).reduce((a, b) => a + b, 0) * 10,
  ) / 10;

  for (const k of Object.keys(inputs) as InputNodeId[]) {
    inputs[k] = Math.round(inputs[k] * 10) / 10;
  }
  for (const k of Object.keys(institutions) as InstitutionNodeId[]) {
    institutions[k] = Math.round(institutions[k] * 10) / 10;
  }
  for (const k of Object.keys(outputs) as OutputNodeId[]) {
    outputs[k] = Math.round(outputs[k] * 10) / 10;
  }

  const payrollSharePct =
    totalVolumeBn > 0 ? Math.round((inputs.Payroll / totalVolumeBn) * 1000) / 10 : 0;
  const capitalPressurePct =
    totalVolumeBn > 0
      ? Math.round((inputs.Capital_Deficit / totalVolumeBn) * 1000) / 10
      : 0;

  // Net fiscal gap of the selected year: non-BVG Capital/Deficit drawdowns vs non-BVG Reserves additions
  const nonBvgDeficit = balancedLinks
    .filter(
      (l) =>
        l.stage === 'input_to_institution' &&
        l.source === 'Capital_Deficit' &&
        l.target !== 'BVG',
    )
    .reduce((a, l) => a + l.value, 0);
  const nonBvgReserveAdd = balancedLinks
    .filter(
      (l) =>
        l.stage === 'institution_to_output' &&
        l.target === 'Reserves_Admin' &&
        l.source !== 'BVG',
    )
    .reduce((a, l) => a + l.value, 0);

  const netFiscalGapBn = Math.round((nonBvgReserveAdd - nonBvgDeficit) * 10) / 10;

  return {
    year,
    links: balancedLinks,
    totalVolumeBn,
    inputs,
    institutions,
    outputs,
    payrollSharePct,
    capitalPressurePct,
    netFiscalGapBn,
    ahvReserveBalanceBn: Math.round(runningAhvReserveBn * 10) / 10,
    institutionBalances,
  };
}

/**
 * Simulates the full 2025–2035 trajectory, rolling forward the Compenswiss
 * AHV reserve (CHF 44.6 Bn end-2025) year by year.
 */
export function simulateTrajectory(config: ScenarioConfig): AnnualFlowResult[] {
  const results: AnnualFlowResult[] = [];
  let ahvReserve = 44.6;

  for (let year = 2025; year <= 2035; year += 1) {
    const res = simulateYearFlows(config, year, ahvReserve);
    results.push(res);

    // Update AHV reserve for next year: AHV Reserve additions - AHV Capital drawdowns
    const ahvDrawdown = res.links
      .filter(
        (l) =>
          l.stage === 'input_to_institution' &&
          l.source === 'Capital_Deficit' &&
          l.target === 'AHV',
      )
      .reduce((a, l) => a + l.value, 0);
    const ahvAddition = res.links
      .filter(
        (l) =>
          l.stage === 'institution_to_output' &&
          l.target === 'Reserves_Admin' &&
          l.source === 'AHV',
      )
      .reduce((a, l) => a + l.value, 0);

    // Compenswiss 2025 operating result net return ~6.34% (modeled conservatively at 6.0%)
    const investmentReturn = ahvReserve > 0 ? ahvReserve * 0.06 : 0;
    ahvReserve = Math.max(0, ahvReserve + investmentReturn + ahvAddition - ahvDrawdown);
  }

  return results;
}
