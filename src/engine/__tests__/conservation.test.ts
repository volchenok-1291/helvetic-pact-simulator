import { describe, expect, it } from 'vitest';
import {
  ANCHOR_FLOWS_2025,
  ANCHOR_FLOWS_2026,
  ANCHOR_FLOWS_2027,
  ANCHOR_FLOWS_2035_BASELINE,
  ANCHOR_FLOWS_2035_HIGH_DISRUPTION,
} from '../../data/baselines';
import { clonePreset } from '../../data/presets';
import { verifyFlowConservation } from '../conservation';
import { simulateTrajectory, simulateYearFlows } from '../sankeyModel';

describe('Flow Conservation & Anchor Tables', () => {
  it('conserves all 5 anchor tables within 0.01 CHF Bn and matches exact totals', () => {
    const anchors = [
      { name: '2025 Actuals', links: ANCHOR_FLOWS_2025, expectedTotal: 223.7 },
      { name: '2026 Projected', links: ANCHOR_FLOWS_2026, expectedTotal: 232.8 },
      { name: '2027 Baseline', links: ANCHOR_FLOWS_2027, expectedTotal: 239.6 },
      { name: '2035 Baseline', links: ANCHOR_FLOWS_2035_BASELINE, expectedTotal: 300.5 },
      { name: '2035 High-Disruption', links: ANCHOR_FLOWS_2035_HIGH_DISRUPTION, expectedTotal: 305.5 },
    ];

    for (const anchor of anchors) {
      const check = verifyFlowConservation(anchor.links, 0.01);
      expect(check.valid, `${anchor.name} failed conservation: maxDiff=${check.maxDiff}`).toBe(true);
      const totalIn = anchor.links
        .filter((l) => l.stage === 'input_to_institution')
        .reduce((acc, l) => acc + l.value, 0);
      const totalOut = anchor.links
        .filter((l) => l.stage === 'institution_to_output')
        .reduce((acc, l) => acc + l.value, 0);
      expect(totalIn).toBeCloseTo(anchor.expectedTotal, 1);
      expect(totalOut).toBeCloseTo(anchor.expectedTotal, 1);
    }
  });

  it('maintains strict per-institution conservation across 2025–2035 for all 4 presets', () => {
    const presetIds = ['baseline', 'high_disruption', 'five_pillar', 'pact_2_0'] as const;
    for (const id of presetIds) {
      const config = clonePreset(id);
      const trajectory = simulateTrajectory(config);
      expect(trajectory).toHaveLength(11);
      for (const yearRes of trajectory) {
        const check = verifyFlowConservation(yearRes.links, 0.01);
        expect(check.valid, `${id} year ${yearRes.year} failed conservation`).toBe(true);
        expect(yearRes.links.every((l) => l.value > 0)).toBe(true);
      }
    }
  });

  it('enforces non-negative Sankey clamp and routes surplus into Reserves_Admin when stacking policies', () => {
    const config = clonePreset('baseline');
    // Stack Five-Pillar + Pact 2.0 on baseline to force institutional surplus
    config.levers.pact2ExecutionPct = 100;
    for (const ev of config.events) {
      ev.enabled = true;
    }

    const res2035 = simulateYearFlows(config, 2035);
    const check = verifyFlowConservation(res2035.links, 0.01);
    expect(check.valid).toBe(true);
    expect(res2035.links.every((l) => l.value > 0)).toBe(true);
    // Reserves_Admin should absorb surplus rather than Capital_Deficit going negative
    expect(res2035.outputs.Reserves_Admin).toBeGreaterThan(20);
  });
});
