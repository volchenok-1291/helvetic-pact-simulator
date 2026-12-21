import { useCallback, useEffect, useMemo, useState } from 'react';
import { clonePreset } from '../data/presets';
import { SOURCES_BY_ID } from '../data/sources';
import { simulateTrajectory } from '../engine/sankeyModel';
import { decodeScenarioFromHash, encodeScenarioToHash } from '../engine/scenarioCodec';
import { computeFourYearStressTest } from '../engine/stressTest';
import type {
  AdvancedStatutoryParams,
  PolicyEventConfig,
  PresetId,
  PrimaryLevers,
  ScenarioConfig,
  SourceRecord,
  SurgicalPolicyModules,
} from '../engine/types';

export type ActiveTab = 'flows' | 'trajectory' | 'citizen' | 'policy' | 'lineage';

export interface InspectedSource {
  source: SourceRecord;
  metricLabel?: string;
  metricValue?: string;
}

export interface UseSimulatorStoreOptions {
  syncUrlHash?: boolean;
  initialTab?: ActiveTab;
  initialHash?: string;
}

function getInitialConfig(initialHash?: string): ScenarioConfig {
  const hash =
    initialHash ?? (typeof window !== 'undefined' ? window.location.hash : '');
  if (hash.startsWith('#s=') || hash.includes('portableBvgCoop=true')) {
    const decoded = decodeScenarioFromHash(hash);
    if (decoded) return decoded;
  }
  return clonePreset('baseline');
}

export function useSimulatorStore(options: UseSimulatorStoreOptions = {}) {
  const { syncUrlHash = true, initialTab, initialHash } = options;
  const [config, setConfig] = useState<ScenarioConfig>(() => getInitialConfig(initialHash));
  const [activeTab, setActiveTab] = useState<ActiveTab>(initialTab ?? 'flows');
  const [inspectedSource, setInspectedSource] = useState<InspectedSource | null>(null);
  const [aboutOpen, setAboutOpen] = useState(false);

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  const baselineTrajectory = useMemo(
    () => simulateTrajectory(clonePreset('baseline')),
    [],
  );

  const trajectory = useMemo(() => simulateTrajectory(config), [config]);

  const stressTest = useMemo(
    () => computeFourYearStressTest(config, trajectory),
    [config, trajectory],
  );

  const selectedYearData = useMemo(
    () =>
      trajectory.find((y) => y.year === config.selectedYear) ??
      trajectory[2],
    [trajectory, config.selectedYear],
  );

  const baselineYearData = useMemo(
    () =>
      baselineTrajectory.find((y) => y.year === config.selectedYear) ??
      baselineTrajectory[2],
    [baselineTrajectory, config.selectedYear],
  );

  // Sync compact URL hash quietly when config changes (only when scoped to /simulator)
  useEffect(() => {
    if (!syncUrlHash) return;
    const { encoded, exceedsLimit } = encodeScenarioToHash(config);
    if (!exceedsLimit && typeof window !== 'undefined') {
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}${window.location.search}#s=${encoded}`,
      );
    }
  }, [config, syncUrlHash]);

  const selectPreset = useCallback((presetId: Exclude<PresetId, 'custom'>) => {
    setConfig((prev) => {
      const next = clonePreset(presetId);
      next.selectedYear = presetId === 'baseline' ? 2027 : 2035;
      // Preserve year if user was scrubbing 2025-2027 in baseline
      if (presetId === 'baseline' && prev.selectedYear <= 2027) {
        next.selectedYear = prev.selectedYear;
      }
      return next;
    });
  }, []);

  const setSelectedYear = useCallback((year: number) => {
    setConfig((prev) => ({
      ...prev,
      selectedYear: Math.min(2035, Math.max(2025, year)),
    }));
  }, []);

  const updateLever = useCallback(
    <K extends keyof PrimaryLevers>(key: K, value: PrimaryLevers[K]) => {
      setConfig((prev) => {
        const nextLevers = { ...prev.levers, [key]: value };
        let nextEvents = prev.events;

        // Guardrail #1: Tab 1 pact2ExecutionPct is single source of truth for Pact 2.0 Waves 1-3
        if (key === 'pact2ExecutionPct') {
          const pct = Number(value);
          nextEvents = prev.events.map((ev) =>
            ev.packageGroup === 'pact_2_0'
              ? { ...ev, enabled: pct > 0, rateParam: 100 }
              : ev,
          );
        }

        return {
          ...prev,
          presetId: 'custom',
          levers: nextLevers,
          events: nextEvents,
        };
      });
    },
    [],
  );

  const updateAdvanced = useCallback(
    <K extends keyof AdvancedStatutoryParams>(key: K, value: AdvancedStatutoryParams[K]) => {
      setConfig((prev) => ({
        ...prev,
        presetId: 'custom',
        advanced: { ...prev.advanced, [key]: value },
      }));
    },
    [],
  );

  const updatePolicyModule = useCallback(
    <K extends keyof SurgicalPolicyModules>(key: K, value: SurgicalPolicyModules[K]) => {
      setConfig((prev) => ({
        ...prev,
        presetId: 'custom',
        policyModules: { ...prev.policyModules, [key]: value },
      }));
    },
    [],
  );

  const updateEvent = useCallback((id: string, patch: Partial<PolicyEventConfig>) => {
    setConfig((prev) => {
      const nextEvents = prev.events.map((ev) =>
        ev.id === id ? { ...ev, ...patch } : ev,
      );
      // Keep Tab 1 pact2ExecutionPct synced if user toggles Pact 2.0 waves in Tab 4
      const anyPact2Enabled = nextEvents.some(
        (ev) => ev.packageGroup === 'pact_2_0' && ev.enabled,
      );
      const nextLevers = {
        ...prev.levers,
        pact2ExecutionPct: anyPact2Enabled
          ? prev.levers.pact2ExecutionPct === 0
            ? 100
            : prev.levers.pact2ExecutionPct
          : 0,
      };
      return {
        ...prev,
        presetId: 'custom',
        levers: nextLevers,
        events: nextEvents,
      };
    });
  }, []);

  const addCustomEvent = useCallback((newEvent: PolicyEventConfig) => {
    setConfig((prev) => ({
      ...prev,
      presetId: 'custom',
      events: [...prev.events, newEvent],
    }));
  }, []);

  const importConfig = useCallback((imported: ScenarioConfig) => {
    setConfig(imported);
  }, []);

  const inspectSourceById = useCallback(
    (sourceId: string, metricLabel?: string, metricValue?: string) => {
      const source = SOURCES_BY_ID[sourceId] ?? SOURCES_BY_ID['bsv-contrib'];
      if (source) {
        setInspectedSource({ source, metricLabel, metricValue });
      }
    },
    [],
  );

  return {
    config,
    activeTab,
    setActiveTab,
    trajectory,
    baselineTrajectory,
    selectedYearData,
    baselineYearData,
    stressTest,
    selectPreset,
    setSelectedYear,
    updateLever,
    updateAdvanced,
    updatePolicyModule,
    updateEvent,
    addCustomEvent,
    importConfig,
    inspectedSource,
    setInspectedSource,
    inspectSourceById,
    aboutOpen,
    setAboutOpen,
  };
}
