import { describe, expect, it } from 'vitest';
import { clonePreset } from '../../data/presets';
import {
  decodeScenarioFromHash,
  encodeScenarioToHash,
  parseScenarioJson,
  URL_CHAR_LIMIT,
} from '../scenarioCodec';

describe('Scenario Zod Codec & lz-string URL Compression', () => {
  it('round-trips all 4 presets cleanly under 2,000 characters', () => {
    const presetIds = ['baseline', 'high_disruption', 'five_pillar', 'pact_2_0'] as const;
    for (const id of presetIds) {
      const config = clonePreset(id);
      const { encoded, length, exceedsLimit } = encodeScenarioToHash(config);
      expect(length).toBeLessThan(URL_CHAR_LIMIT);
      expect(exceedsLimit).toBe(false);

      const decoded = decodeScenarioFromHash(`#s=${encoded}`);
      expect(decoded).not.toBeNull();
      expect(decoded?.presetId).toBe(id);
      expect(decoded?.schemaVersion).toBe(1);
    }
  });

  it('rejects malformed JSON via Zod schema', () => {
    const bad = parseScenarioJson('{"schemaVersion": 99, "presetId": "invalid"}');
    expect(bad.ok).toBe(false);
  });

  it('flags exceedsLimit when custom event list grows past 2,000 encoded chars', () => {
    const config = clonePreset('baseline');
    for (let i = 0; i < 45; i += 1) {
      config.events.push({
        id: `custom_policy_event_with_unique_identifier_${i}_${Math.random().toString(36).slice(2)}`,
        templateKey: 'five_pillar_vat',
        name: `Custom Canton Initiative #${i} — Long Descriptive Policy Name With Distinct Tokens ${i * 7919}`,
        packageGroup: 'standalone',
        enabled: i % 2 === 0,
        startYear: 2027 + (i % 8),
        rateParam: 1.5 + i * 0.1,
        customYieldBn: 0.25 + i * 0.03,
        sourceId: 'scenario-5pillar',
      });
    }
    const { length, exceedsLimit } = encodeScenarioToHash(config);
    expect(length).toBeGreaterThan(URL_CHAR_LIMIT);
    expect(exceedsLimit).toBe(true);
  });
});
