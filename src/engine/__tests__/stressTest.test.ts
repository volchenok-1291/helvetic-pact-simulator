import { describe, expect, it } from 'vitest';
import { clonePreset } from '../../data/presets';
import { simulateTrajectory } from '../sankeyModel';
import { computeFourYearStressTest } from '../stressTest';

describe('4-Year AI Displacement Stress Test', () => {
  it('matches exact 4-year stress-test parity under High-Disruption', () => {
    const config = clonePreset('high_disruption');
    const trajectory = simulateTrajectory(config);
    const stress = computeFourYearStressTest(config, trajectory);

    expect(stress.workforceBase).toBe(5410000);
    expect(stress.displacedJobs).toBe(546098);
    expect(stress.blendedWageChf).toBe(107500);
    expect(stress.lostAnnualWagesBn).toBeCloseTo(58.7, 1);
    expect(stress.peakSqueezeBn).toBeCloseTo(35.8, 1);
    expect(stress.permanentStructuralGapBn).toBeCloseTo(25.1, 1);
    expect(stress.ahvReserveExhaustionYear).not.toBeNull();
  });

  it('preserves Compenswiss AHV reserves through 2035 under Helvetic Pact 2.0', () => {
    const config = clonePreset('pact_2_0');
    const trajectory = simulateTrajectory(config);
    const stress = computeFourYearStressTest(config, trajectory);

    expect(stress.ahvReserveExhaustionYear).toBeNull();
  });
});
