import { compressToEncodedURIComponent, decompressFromEncodedURIComponent } from 'lz-string';
import { z } from 'zod';
import { POLICY_EVENT_TEMPLATES } from '../data/policyTemplates';
import { clonePreset, DEFAULT_POLICY_MODULES } from '../data/presets';
import type { ScenarioConfig } from './types';

export const URL_CHAR_LIMIT = 2000;

const TEMPLATE_NAME_MAP = new Map(
  POLICY_EVENT_TEMPLATES.map((t) => [t.templateKey, t.name]),
);

export const PrimaryLeversSchema = z.object({
  highWageAiDisplacementPct: z.number().min(0).max(100),
  midWageAutomationPct: z.number().min(0).max(100),
  healthcareInflationPct: z.number().min(-20).max(40),
  corporateProfitCapturePct: z.number().min(0).max(100),
  retrainingRetentionPct: z.number().min(0).max(100),
  pact2ExecutionPct: z.number().min(0).max(100),
});

export const AdvancedStatutoryParamsSchema = z.object({
  use2027Thresholds: z.boolean(),
  alvCapChf: z.number().min(100000).max(300000),
  skosIntakePct: z.number().min(0).max(100),
  dcPowerTwh: z.number().min(2.1).max(7.0),
});

export const PolicyEventConfigSchema = z.object({
  id: z.string().min(1),
  templateKey: z.string().min(1),
  name: z.string().min(1),
  packageGroup: z.enum(['five_pillar', 'pact_2_0', 'standalone']),
  enabled: z.boolean(),
  startYear: z.number().int().min(2026).max(2035),
  rateParam: z.number().min(0).max(200),
  customYieldBn: z.number().min(0).max(100).optional(),
  sourceId: z.string().min(1),
});

export const SurgicalPolicyModulesSchema = z.object({
  autoArt46: z.boolean(),
  coordMode: z.enum(['flat', 'prorated', 'percent20']),
  alvBvgCreditRate: z.number().min(0).max(10),
  vestedEquityDefault: z.boolean(),
  subjektBudget: z.number().min(0).max(2.5),
  coopBudget: z.number().min(0).max(2.5),
});

export const ScenarioConfigSchema = z.object({
  schemaVersion: z.literal(1),
  presetId: z.enum(['baseline', 'high_disruption', 'five_pillar', 'pact_2_0', 'custom']),
  selectedYear: z.number().int().min(2025).max(2035),
  levers: PrimaryLeversSchema,
  advanced: AdvancedStatutoryParamsSchema,
  policyModules: SurgicalPolicyModulesSchema.default({ ...DEFAULT_POLICY_MODULES }),
  events: z.array(PolicyEventConfigSchema),
});

function migrateLegacyScenarioPayload(raw: unknown): unknown {
  if (!raw || typeof raw !== 'object') return raw;
  const obj = raw as Record<string, unknown>;
  const levers =
    obj.levers && typeof obj.levers === 'object'
      ? (obj.levers as Record<string, unknown>)
      : undefined;
  const advanced =
    obj.advanced && typeof obj.advanced === 'object'
      ? (obj.advanced as Record<string, unknown>)
      : undefined;

  const hasLegacyFlag =
    obj.portableBvgCoop === true ||
    levers?.portableBvgCoop === true ||
    advanced?.portableBvgCoop === true;

  if (hasLegacyFlag && !obj.policyModules) {
    obj.policyModules = {
      ...DEFAULT_POLICY_MODULES,
      autoArt46: true,
      coordMode: 'prorated',
      subjektBudget: 0.8,
    };
  }

  if ('portableBvgCoop' in obj) delete obj.portableBvgCoop;
  if (levers && 'portableBvgCoop' in levers) delete levers.portableBvgCoop;
  if (advanced && 'portableBvgCoop' in advanced) delete advanced.portableBvgCoop;

  return obj;
}

export function encodeScenarioToHash(config: ScenarioConfig): {
  encoded: string;
  length: number;
  exceedsLimit: boolean;
} {
  // Compact event names that match templates so standard URLs stay well under 2,000 chars
  const compactConfig = {
    ...config,
    events: config.events.map((e) => {
      const tplName = TEMPLATE_NAME_MAP.get(e.templateKey);
      return tplName === e.name ? { ...e, name: '_' } : e;
    }),
  };
  const json = JSON.stringify(compactConfig);
  const encoded = compressToEncodedURIComponent(json);
  return {
    encoded,
    length: encoded.length,
    exceedsLimit: encoded.length > URL_CHAR_LIMIT,
  };
}

export function decodeScenarioFromHash(hash: string): ScenarioConfig | null {
  try {
    if (hash.includes('portableBvgCoop=true') && !hash.startsWith('#s=')) {
      const migrated = clonePreset('baseline');
      migrated.presetId = 'custom';
      migrated.policyModules = {
        ...DEFAULT_POLICY_MODULES,
        autoArt46: true,
        coordMode: 'prorated',
        subjektBudget: 0.8,
      };
      return migrated;
    }
    const clean = hash.startsWith('#s=') ? hash.slice(3) : hash;
    if (!clean) return null;
    const decompressed = decompressFromEncodedURIComponent(clean);
    if (!decompressed) return null;
    const parsed = migrateLegacyScenarioPayload(JSON.parse(decompressed)) as Record<string, unknown>;
    if (parsed && Array.isArray(parsed.events)) {
      parsed.events = parsed.events.map((e: Record<string, unknown>) => {
        if (e.name === '_' && typeof e.templateKey === 'string') {
          return { ...e, name: TEMPLATE_NAME_MAP.get(e.templateKey) ?? e.templateKey };
        }
        return e;
      });
    }
    const validated = ScenarioConfigSchema.safeParse(parsed);
    return validated.success ? validated.data : null;
  } catch {
    return null;
  }
}

export function parseScenarioJson(rawJson: string): {
  ok: true;
  config: ScenarioConfig;
} | {
  ok: false;
  error: string;
} {
  try {
    const parsed = migrateLegacyScenarioPayload(JSON.parse(rawJson));
    const validated = ScenarioConfigSchema.safeParse(parsed);
    if (!validated.success) {
      return { ok: false, error: validated.error.issues[0]?.message ?? 'Invalid scenario schema' };
    }
    return { ok: true, config: validated.data };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Invalid JSON' };
  }
}
