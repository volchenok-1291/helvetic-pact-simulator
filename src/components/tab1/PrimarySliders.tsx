import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { AdvancedStatutoryParams, PrimaryLevers } from '../../engine/types';
import { CitationBadge } from '../common/CitationBadge';

interface PrimarySlidersProps {
  levers: PrimaryLevers;
  advanced: AdvancedStatutoryParams;
  onUpdateLever: <K extends keyof PrimaryLevers>(key: K, value: PrimaryLevers[K]) => void;
  onUpdateAdvanced: <K extends keyof AdvancedStatutoryParams>(
    key: K,
    value: AdvancedStatutoryParams[K],
  ) => void;
  onInspect: (sourceId: string, metricLabel?: string, metricValue?: string) => void;
}

export function PrimarySliders({
  levers,
  advanced,
  onUpdateLever,
  onUpdateAdvanced,
  onInspect,
}: PrimarySlidersProps) {
  const { t } = useTranslation();
  const [advOpen, setAdvOpen] = useState(false);

  const sliderDefs: Array<{
    key: keyof PrimaryLevers;
    label: string;
    min: number;
    max: number;
    step: number;
    unit: string;
    sourceId: string;
  }> = [
    {
      key: 'highWageAiDisplacementPct',
      label: t('tab1.highWageAi'),
      min: 0,
      max: 100,
      step: 5,
      unit: '%',
      sourceId: 'kof-uzh-2026',
    },
    {
      key: 'midWageAutomationPct',
      label: t('tab1.midWageAuto'),
      min: 0,
      max: 100,
      step: 5,
      unit: '%',
      sourceId: 'einstain-2026',
    },
    {
      key: 'healthcareInflationPct',
      label: t('tab1.healthcareInf'),
      min: -20,
      max: 40,
      step: 2,
      unit: '%',
      sourceId: 'obsan-05-26',
    },
    {
      key: 'corporateProfitCapturePct',
      label: t('tab1.corpCapture'),
      min: 0,
      max: 100,
      step: 5,
      unit: '%',
      sourceId: 'efv-revenues',
    },
    {
      key: 'retrainingRetentionPct',
      label: t('tab1.retrainingBoost'),
      min: 0,
      max: 100,
      step: 5,
      unit: '%',
      sourceId: 'sbfi-subsidies',
    },
    {
      key: 'pact2ExecutionPct',
      label: t('tab1.pact2Exec'),
      min: 0,
      max: 100,
      step: 5,
      unit: '%',
      sourceId: 'scenario-pact2',
    },
  ];

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs space-y-4">
      <div>
        <h2 className="text-sm font-bold text-[#111111]">{t('tab1.leversTitle')}</h2>
        <p className="text-xs text-[#575B5F]">{t('tab1.leversSubtitle')}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sliderDefs.map((s) => {
          const val = levers[s.key];
          return (
            <div
              key={s.key}
              className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor={`slider-${s.key}`}
                  className="text-xs font-semibold text-[#111111] flex items-center gap-1"
                >
                  <span>{s.label}</span>
                  <CitationBadge
                    sourceId={s.sourceId}
                    metricLabel={s.label}
                    metricValue={`${val}${s.unit}`}
                    onInspect={onInspect}
                  />
                </label>
                <span className="text-xs font-bold tabular-nums text-[#D52B1E]">
                  {val > 0 && s.min < 0 ? `+${val}` : val}
                  {s.unit}
                </span>
              </div>
              <input
                id={`slider-${s.key}`}
                type="range"
                min={s.min}
                max={s.max}
                step={s.step}
                value={val}
                onChange={(e) => onUpdateLever(s.key, Number(e.target.value))}
                className="w-full accent-[#D52B1E] cursor-pointer"
              />
            </div>
          );
        })}
      </div>

      {/* Collapsible Advanced Statutory Parameters */}
      <div className="border-t border-slate-200 pt-3">
        <button
          type="button"
          onClick={() => setAdvOpen((o) => !o)}
          aria-expanded={advOpen}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111111] hover:text-[#D52B1E]"
        >
          {advOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          <span>{t('tab1.advancedToggle')}</span>
        </button>

        {advOpen && (
          <div className="mt-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
            <label className="flex items-start gap-2 p-2.5 rounded-lg border border-slate-200 bg-slate-50 text-xs text-[#111111] cursor-pointer">
              <input
                type="checkbox"
                checked={advanced.use2027Thresholds}
                onChange={(e) => onUpdateAdvanced('use2027Thresholds', e.target.checked)}
                className="mt-0.5 accent-[#D52B1E]"
              />
              <span>{t('tab1.use2027Thresholds')}</span>
            </label>

            <div className="p-2.5 rounded-lg border border-slate-200 bg-slate-50 space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-[#111111]">{t('tab1.alvCap')}</span>
                <span className="font-bold tabular-nums">{advanced.alvCapChf.toLocaleString('en-CH')}</span>
              </div>
              <input
                type="range"
                min={120000}
                max={200000}
                step={2000}
                value={advanced.alvCapChf}
                onChange={(e) => onUpdateAdvanced('alvCapChf', Number(e.target.value))}
                className="w-full accent-[#D52B1E]"
              />
            </div>

            <div className="p-2.5 rounded-lg border border-slate-200 bg-slate-50 space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-[#111111]">{t('tab1.skosIntake')}</span>
                <span className="font-bold tabular-nums">{advanced.skosIntakePct}%</span>
              </div>
              <input
                type="range"
                min={20}
                max={100}
                step={5}
                value={advanced.skosIntakePct}
                onChange={(e) => onUpdateAdvanced('skosIntakePct', Number(e.target.value))}
                className="w-full accent-[#D52B1E]"
              />
            </div>

            <div className="p-2.5 rounded-lg border border-slate-200 bg-slate-50 space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-[#111111]">{t('tab1.dcPower')}</span>
                <span className="font-bold tabular-nums">{advanced.dcPowerTwh.toFixed(1)} TWh</span>
              </div>
              <input
                type="range"
                min={2.1}
                max={7.0}
                step={0.1}
                value={advanced.dcPowerTwh}
                onChange={(e) => onUpdateAdvanced('dcPowerTwh', Number(e.target.value))}
                className="w-full accent-[#D52B1E]"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
