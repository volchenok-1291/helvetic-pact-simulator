import { useTranslation } from 'react-i18next';
import type { AnnualFlowResult, PolicyEventConfig, ScenarioConfig } from '../../engine/types';
import { BiExportStudio } from './BiExportStudio';
import { PolicyTimeline } from './PolicyTimeline';
import { WaterfallBridgeChart } from './WaterfallBridgeChart';

interface PolicyExportTabProps {
  config: ScenarioConfig;
  trajectory: AnnualFlowResult[];
  onUpdateEvent: (id: string, patch: Partial<PolicyEventConfig>) => void;
  onAddCustomEvent: (event: PolicyEventConfig) => void;
  onImportConfig: (cfg: ScenarioConfig) => void;
  onInspect: (sourceId: string, metricLabel?: string, metricValue?: string) => void;
}

export function PolicyExportTab({
  config,
  trajectory,
  onUpdateEvent,
  onAddCustomEvent,
  onImportConfig,
  onInspect,
}: PolicyExportTabProps) {
  const { t } = useTranslation();

  return (
    <div className="space-y-4">
      <h2 className="text-base font-bold text-[#111111]">{t('tab4.title')}</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <PolicyTimeline
          config={config}
          onUpdateEvent={onUpdateEvent}
          onAddCustomEvent={onAddCustomEvent}
          onInspect={onInspect}
        />
        <WaterfallBridgeChart config={config} onInspect={onInspect} />
      </div>
      <BiExportStudio
        config={config}
        trajectory={trajectory}
        onImportConfig={onImportConfig}
      />
    </div>
  );
}
