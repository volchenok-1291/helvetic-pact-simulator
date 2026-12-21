import { useTranslation } from 'react-i18next';
import { calcCohortExposure, calcHousingImpact } from '../../engine/housingAndCohorts';
import type { AnnualFlowResult, PolicyEventConfig, ScenarioConfig } from '../../engine/types';
import { formatChfBn, type SupportedLang } from '../../i18n';
import { BiExportStudio } from './BiExportStudio';
import { PolicyTimeline } from './PolicyTimeline';
import { WaterfallBridgeChart } from './WaterfallBridgeChart';

interface PolicyExportTabProps {
  config: ScenarioConfig;
  trajectory: AnnualFlowResult[];
  displacedJobs: number;
  onUpdateEvent: (id: string, patch: Partial<PolicyEventConfig>) => void;
  onAddCustomEvent: (event: PolicyEventConfig) => void;
  onImportConfig: (cfg: ScenarioConfig) => void;
  onInspect: (sourceId: string, metricLabel?: string, metricValue?: string) => void;
}

export function PolicyExportTab({
  config,
  trajectory,
  displacedJobs,
  onUpdateEvent,
  onAddCustomEvent,
  onImportConfig,
  onInspect,
}: PolicyExportTabProps) {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language as SupportedLang) || 'en';
  const pm = config.policyModules;
  const housingActive = pm.subjektBudget > 0 || pm.coopBudget > 0;
  const yearsElapsed = Math.max(0, config.selectedYear - 2027);
  const housing = housingActive
    ? calcHousingImpact({
        yearsElapsed,
        subjektBudget: pm.subjektBudget,
        coopBudget: pm.coopBudget,
      })
    : null;
  const cohort = housingActive
    ? calcCohortExposure({ displacedJobs, policyModules: pm, yearsElapsed })
    : null;

  return (
    <div className="space-y-4">
      <h2 className="text-base font-bold text-[#111111]">{t('tab4.title')}</h2>
      {housing && cohort && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-[#111111]">
            {t('tab4.housingSummaryLabel')}
          </span>
          <div className="flex flex-wrap items-center gap-4 tabular-nums">
            <span>
              {t('tab3.netFiscalCost')}:{' '}
              <strong className="text-[#D97706]">
                {formatChfBn(housing.netFiscalCost, lang, 2)}
              </strong>
            </span>
            <span>
              {t('tab3.effectiveRelief')}:{' '}
              <strong className="text-[#0F8B78]">
                {formatChfBn(housing.totalEffectiveRelief, lang, 2)}
              </strong>
            </span>
            <span>
              {t('tab3.delayedElSavings')}:{' '}
              <strong className="text-[#1A73E8]">
                -{formatChfBn(cohort.delayedElSavingsBn, lang, 2)}
              </strong>
            </span>
          </div>
        </div>
      )}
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
