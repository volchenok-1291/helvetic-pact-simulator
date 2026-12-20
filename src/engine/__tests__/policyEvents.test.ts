import { describe, expect, it } from 'vitest';
import { clonePreset } from '../../data/presets';
import {
  computePolicyImpactForYear,
  computeWaterfallBridge,
  evaluatePolicyEventYieldBn,
} from '../policyEvents';

describe('Policy Events & Waterfall Bridge', () => {
  it('closes the CHF 25.1 Bn permanent gap to CHF 0.0 Bn at 100% Helvetic Pact 2.0 execution', () => {
    const config = clonePreset('pact_2_0');
    const bridge = computeWaterfallBridge(config, 2035);

    expect(bridge.startingGapBn).toBe(-25.1);
    expect(bridge.totalOffsetBn).toBeCloseTo(25.1, 1);
    expect(bridge.remainingGapBn).toBeCloseTo(0.0, 1);
  });

  it('closes the CHF 25.1 Bn permanent gap to CHF 0.0 Bn under Five-Pillar Rebalancing', () => {
    const config = clonePreset('five_pillar');
    const bridge = computeWaterfallBridge(config, 2035);

    expect(bridge.startingGapBn).toBe(-25.1);
    expect(bridge.totalOffsetBn).toBeCloseTo(25.1, 1);
    expect(bridge.remainingGapBn).toBeCloseTo(0.0, 1);
  });

  it('proves Data Center Power Tax alone is not a silver bullet (0.35 Bn at 3.5 TWh × 0.10 CHF/kWh)', () => {
    const config = clonePreset('baseline');
    const dcEvent = config.events.find((e) => e.templateKey === 'dc_power_tax')!;
    dcEvent.enabled = true;

    const yieldBn = evaluatePolicyEventYieldBn(dcEvent, 2030, config);
    expect(yieldBn).toBeCloseTo(0.35, 2);
  });

  it('drives Pact 2.0 Waves 1-3 from Tab 1 pact2ExecutionPct without double-counting', () => {
    const config = clonePreset('pact_2_0');
    config.levers.pact2ExecutionPct = 50;

    const impact = computePolicyImpactForYear(config, 2035);
    expect(impact.totalYieldBn).toBeCloseTo(12.55, 2);
  });
});
