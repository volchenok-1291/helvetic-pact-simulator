import { compressToEncodedURIComponent } from 'lz-string';
import { describe, expect, it } from 'vitest';
import { clonePreset } from '../../data/presets';
import { CONSTANTS_2027, getThresholdForYear } from '../../data/statutoryThresholds';
import { calcEffectiveIncome, calcInsuredSalary } from '../bvgCalculator';
import { verifyFlowConservation } from '../conservation';
import {
  COHORT_MATRIX,
  calcCohortExposure,
  calcHousingImpact,
  shouldShowConstructionLagAlert,
} from '../housingAndCohorts';
import { simulateTrajectory } from '../sankeyModel';
import { decodeScenarioFromHash, encodeScenarioToHash } from '../scenarioCodec';

describe('QA Audit Suite: 2027 Statutory BVG Portability, Housing Shield & 6-Cohort Matrix', () => {
  it('QA-01: loads default 2027 baseline statutory constants accurately', () => {
    const baseline = clonePreset('baseline');
    expect(baseline.selectedYear).toBe(2027);
    expect(baseline.advanced.use2027Thresholds).toBe(true);
    expect(CONSTANTS_2027.BVG_ENTRY_THRESHOLD).toBe(23040);
    expect(CONSTANTS_2027.BVG_COORD_DEDUCTION).toBe(26880);
    expect(CONSTANTS_2027.EL_RENT_CAP_SINGLE.region1).toBe(19260);
    expect(CONSTANTS_2027.AHV_MAX_ANNUAL_GROSS).toBe(33280);
    expect(getThresholdForYear('bvg_entry_threshold', 2027)).toBe(23040);
    expect(getThresholdForYear('bvg_coordination_deduction', 2027)).toBe(26880);
    expect(getThresholdForYear('el_rent_cap_single_r1', 2027)).toBe(19260);
    expect(getThresholdForYear('ahv_max_annual_gross', 2027)).toBe(33280);
  });

  it('QA-02: multi-job worker with autoArt46=false and flat coordMode has effectiveIncome=20,250 (<23,040) -> 0 insured salary', () => {
    const effective = calcEffectiveIncome(45000, 3, false);
    expect(effective).toBe(20250);

    const insured = calcInsuredSalary({
      grossIncome: 45000,
      jobsCount: 3,
      pensum: 0.8,
      autoArt46: false,
      coordMode: 'flat',
    });
    expect(insured).toBe(0);
  });

  it('QA-03: same multi-job worker with autoArt46=true and prorated coordMode -> effectiveIncome=45,000, coord=21,504 -> 23,496 insured salary', () => {
    const effective = calcEffectiveIncome(45000, 3, true);
    expect(effective).toBe(45000);

    const insured = calcInsuredSalary({
      grossIncome: 45000,
      jobsCount: 3,
      pensum: 0.8,
      autoArt46: true,
      coordMode: 'prorated',
    });
    expect(insured).toBe(23496);
  });

  it('QA-04: low-income single job (28,000) with flat coordMode clamps to statutory minimum 3,840', () => {
    const insured = calcInsuredSalary({
      grossIncome: 28000,
      jobsCount: 1,
      pensum: 1,
      autoArt46: false,
      coordMode: 'flat',
    });
    expect(insured).toBe(3840);
  });

  it('QA-05: calcHousingImpact in Year 2030 (yearsElapsed=3) with coopBudget=1.0B -> maturity=0, relief=0, netFiscalCost=1.35B', () => {
    const res = calcHousingImpact({
      yearsElapsed: 3,
      coopBudget: 1.0,
      subjektBudget: 0,
    });
    expect(res.coopMaturity).toBe(0);
    expect(res.coopEffectiveRelief).toBe(0);
    expect(res.netFiscalCost).toBe(1.35);
  });

  it('QA-06: calcHousingImpact in Year 2042 (yearsElapsed=15) with coopBudget=1.0B -> maturity=1.0, relief=0.60B, netFiscalCost=1.35B', () => {
    const res = calcHousingImpact({
      yearsElapsed: 15,
      coopBudget: 1.0,
      subjektBudget: 0,
    });
    expect(res.coopMaturity).toBe(1.0);
    expect(res.coopEffectiveRelief).toBe(0.6);
    expect(res.netFiscalCost).toBe(1.35);
  });

  it('QA-07: calcHousingImpact in Year 2028 with subjektBudget=1.0B -> relief=0.95B, netFiscalCost=1.0B (0-year lag)', () => {
    const res = calcHousingImpact({
      yearsElapsed: 1,
      subjektBudget: 1.0,
      coopBudget: 0,
    });
    expect(res.subjektEffectiveRelief).toBe(0.95);
    expect(res.netFiscalCost).toBe(1.0);
  });

  it('QA-08: 6-cohort weights sum strictly to 1.00 and fragmented_gig_pivots BVG mult drops 1.15 -> 0.65 on Art. 46 + non-flat coord', () => {
    const weightSum = COHORT_MATRIX.reduce((acc, c) => acc + c.weight, 0);
    expect(weightSum).toBeCloseTo(1.0, 10);
    expect(COHORT_MATRIX).toHaveLength(6);

    const baselineExposure = calcCohortExposure({
      displacedJobs: 546098,
      policyModules: clonePreset('baseline').policyModules,
      yearsElapsed: 3,
    });
    const gigBaseline = baselineExposure.rows.find((r) => r.id === 'fragmented_gig_pivots');
    expect(gigBaseline?.bvgMult).toBe(1.15);
    expect(baselineExposure.multiJobUptakePct).toBe(15);

    const reformExposure = calcCohortExposure({
      displacedJobs: 546098,
      policyModules: {
        ...clonePreset('baseline').policyModules,
        autoArt46: true,
        coordMode: 'prorated',
      },
      yearsElapsed: 3,
    });
    const gigReform = reformExposure.rows.find((r) => r.id === 'fragmented_gig_pivots');
    expect(gigReform?.bvgMult).toBe(0.65);
    expect(reformExposure.multiJobUptakePct).toBe(95);
  });

  it('QA-09: Construction Lag Alert renders on 2027-2030 when coopBudget > 0 and clears on 2035-2045', () => {
    expect(shouldShowConstructionLagAlert('2027_2030', 0)).toBe(false);
    expect(shouldShowConstructionLagAlert('2027_2030', 0.5)).toBe(true);
    expect(shouldShowConstructionLagAlert('2035_2045', 0.5)).toBe(false);
  });

  it('QA-10: legacy bookmarked URL with portableBvgCoop=true migrates cleanly to 4-lever state', () => {
    const legacyPayload = {
      schemaVersion: 1,
      presetId: 'pact_2_0',
      selectedYear: 2035,
      levers: {
        highWageAiDisplacementPct: 100,
        midWageAutomationPct: 100,
        healthcareInflationPct: 0,
        corporateProfitCapturePct: 0,
        retrainingRetentionPct: 60,
        pact2ExecutionPct: 100,
      },
      advanced: {
        use2027Thresholds: true,
        alvCapChf: 148200,
        skosIntakePct: 60,
        dcPowerTwh: 3.5,
      },
      portableBvgCoop: true,
      events: [],
    };
    const legacyHash = `#s=${compressToEncodedURIComponent(JSON.stringify(legacyPayload))}`;
    const decoded = decodeScenarioFromHash(legacyHash);
    expect(decoded).not.toBeNull();
    expect(decoded?.policyModules.autoArt46).toBe(true);
    expect(decoded?.policyModules.coordMode).toBe('prorated');
    expect(decoded?.policyModules.subjektBudget).toBe(0.8);

    const queryMigrated = decodeScenarioFromHash('#portableBvgCoop=true');
    expect(queryMigrated).not.toBeNull();
    expect(queryMigrated?.policyModules.autoArt46).toBe(true);
    expect(queryMigrated?.policyModules.coordMode).toBe('prorated');
    expect(queryMigrated?.policyModules.subjektBudget).toBe(0.8);

    // Also verify all presets stay well under 2,000-character URL limit
    for (const id of ['baseline', 'high_disruption', 'five_pillar', 'pact_2_0'] as const) {
      const encoded = encodeScenarioToHash(clonePreset(id));
      expect(encoded.exceedsLimit).toBe(false);
    }
  });

  it('preserves strict Sankey flow conservation under extreme Housing Shield & BVG surgical settings', () => {
    const extreme = clonePreset('high_disruption');
    extreme.policyModules = {
      autoArt46: true,
      coordMode: 'percent20',
      alvBvgCreditRate: 10,
      vestedEquityDefault: true,
      subjektBudget: 2.5,
      coopBudget: 2.5,
    };
    const traj = simulateTrajectory(extreme);
    for (const yr of traj) {
      expect(Number.isFinite(yr.totalVolumeBn)).toBe(true);
      expect(Object.is(yr.netFiscalGapBn, -0)).toBe(false);
      const check = verifyFlowConservation(yr.links, 0.01);
      expect(check.valid).toBe(true);
    }
  });
});
