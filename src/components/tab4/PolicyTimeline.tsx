import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { POLICY_EVENT_TEMPLATES } from '../../data/policyTemplates';
import { evaluatePolicyEventYieldBn } from '../../engine/policyEvents';
import type { PolicyEventConfig, ScenarioConfig } from '../../engine/types';
import { formatChfBn, type SupportedLang } from '../../i18n';
import { CitationBadge } from '../common/CitationBadge';

interface PolicyTimelineProps {
  config: ScenarioConfig;
  onUpdateEvent: (id: string, patch: Partial<PolicyEventConfig>) => void;
  onAddCustomEvent: (event: PolicyEventConfig) => void;
  onInspect: (sourceId: string, metricLabel?: string, metricValue?: string) => void;
}

export function PolicyTimeline({
  config,
  onUpdateEvent,
  onAddCustomEvent,
  onInspect,
}: PolicyTimelineProps) {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language as SupportedLang) || 'en';
  const [customName, setCustomName] = useState('');
  const [customYield, setCustomYield] = useState(2.5);
  const [showAdd, setShowAdd] = useState(false);

  const templateMap = new Map(
    POLICY_EVENT_TEMPLATES.map((tpl) => [tpl.templateKey, tpl]),
  );

  const handleCreateCustom = () => {
    if (!customName.trim()) return;
    onAddCustomEvent({
      id: `custom_${Date.now()}`,
      templateKey: 'custom',
      name: customName.trim(),
      packageGroup: 'standalone',
      enabled: true,
      startYear: 2028,
      rateParam: 100,
      customYieldBn: customYield,
      sourceId: 'scenario-5pillar',
    });
    setCustomName('');
    setShowAdd(false);
  };

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-[#111111]">{t('tab4.timelineTitle')}</h3>
          <p className="text-xs text-[#575B5F]">{t('tab4.timelineSubtitle')}</p>
        </div>
        <button
          type="button"
          onClick={() => setShowAdd((s) => !s)}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-200 bg-slate-50 text-xs font-semibold text-[#111111] hover:border-[#D52B1E] hover:text-[#D52B1E]"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{t('tab4.addCustom')}</span>
        </button>
      </div>

      {showAdd && (
        <div className="p-3 rounded-lg border border-slate-200 bg-slate-50 flex flex-wrap items-end gap-2 text-xs">
          <label className="flex-1 min-w-[160px] space-y-1">
            <span className="font-semibold text-[#575B5F]">{t('tab4.measureName')}</span>
            <input
              type="text"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              placeholder={t('tab4.measurePlaceholder')}
              className="w-full px-2.5 py-1.5 rounded border border-slate-300 bg-white"
            />
          </label>
          <label className="w-28 space-y-1">
            <span className="font-semibold text-[#575B5F]">{t('tab4.yieldChfBn')}</span>
            <input
              type="number"
              min={0.1}
              max={25}
              step={0.1}
              value={customYield}
              onChange={(e) => setCustomYield(Number(e.target.value))}
              className="w-full px-2.5 py-1.5 rounded border border-slate-300 bg-white tabular-nums"
            />
          </label>
          <button
            type="button"
            onClick={handleCreateCustom}
            className="px-3 py-1.5 rounded bg-[#D52B1E] text-white font-semibold"
          >
            {t('tab4.addBtn')}
          </button>
        </div>
      )}

      <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
        {config.events.map((ev) => {
          const tpl = templateMap.get(ev.templateKey);
          const yieldBn = evaluatePolicyEventYieldBn(ev, 2035, config);
          const displayName = t(`tab4.events.${ev.templateKey}.name`, { defaultValue: ev.name });
          const displayRateLabel = tpl
            ? t(`tab4.events.${ev.templateKey}.rateLabel`, { defaultValue: tpl.rateLabel })
            : '';
          return (
            <div
              key={ev.id}
              className={`rounded-lg border p-2.5 text-xs transition-colors ${
                ev.enabled
                  ? 'border-slate-300 bg-white'
                  : 'border-slate-200 bg-slate-50/70 opacity-75'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <label className="flex items-start gap-2 cursor-pointer flex-1">
                  <input
                    type="checkbox"
                    checked={ev.enabled}
                    onChange={(e) => onUpdateEvent(ev.id, { enabled: e.target.checked })}
                    className="mt-0.5 accent-[#D52B1E]"
                  />
                  <span className="font-semibold text-[#111111]">{displayName}</span>
                </label>

                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="font-bold tabular-nums text-[#0F8B78]">
                    +{formatChfBn(yieldBn, lang, 2)}
                  </span>
                  <CitationBadge
                    sourceId={ev.sourceId}
                    metricLabel={displayName}
                    metricValue={`+${formatChfBn(yieldBn, lang, 2)}`}
                    onInspect={onInspect}
                  />
                </div>
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-3 pl-5">
                <label className="inline-flex items-center gap-1.5 text-[11px] text-[#575B5F]">
                  <span>{t('tab4.startLabel')}:</span>
                  <select
                    value={ev.startYear}
                    onChange={(e) => onUpdateEvent(ev.id, { startYear: Number(e.target.value) })}
                    className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-semibold text-[#111111]"
                  >
                    {[2027, 2028, 2029, 2030, 2031, 2032, 2033, 2034, 2035].map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                </label>

                {tpl && (
                  <div className="flex items-center gap-2 flex-1 min-w-[140px]">
                    <span className="text-[11px] text-[#575B5F] shrink-0">
                      {displayRateLabel}:
                    </span>
                    <input
                      type="range"
                      min={tpl.rateMin}
                      max={tpl.rateMax}
                      step={tpl.rateStep}
                      value={ev.rateParam}
                      onChange={(e) => onUpdateEvent(ev.id, { rateParam: Number(e.target.value) })}
                      className="w-full accent-[#D52B1E]"
                    />
                    <span className="text-[11px] font-bold tabular-nums shrink-0">
                      {ev.rateParam} {tpl.rateUnit}
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
