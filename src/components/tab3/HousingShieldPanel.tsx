import { useMemo, useState } from 'react';
import { AlertTriangle, Building2, Home } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  calcCohortExposure,
  calcHousingImpact,
  shouldShowConstructionLagAlert,
} from '../../engine/housingAndCohorts';
import type { HousingHorizon, SurgicalPolicyModules } from '../../engine/types';
import { formatChfBn, formatNumber, type SupportedLang } from '../../i18n';
import { CitationBadge } from '../common/CitationBadge';

interface HousingShieldPanelProps {
  policyModules: SurgicalPolicyModules;
  displacedJobs: number;
  onUpdatePolicyModule: <K extends keyof SurgicalPolicyModules>(
    key: K,
    value: SurgicalPolicyModules[K],
  ) => void;
  onInspect: (sourceId: string, metricLabel?: string, metricValue?: string) => void;
}

export function HousingShieldPanel({
  policyModules,
  displacedJobs,
  onUpdatePolicyModule,
  onInspect,
}: HousingShieldPanelProps) {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language as SupportedLang) || 'en';
  const [horizon, setHorizon] = useState<HousingHorizon>('2027_2030');

  const yearsElapsed = horizon === '2027_2030' ? 3 : 15;
  const showLagAlert = shouldShowConstructionLagAlert(horizon, policyModules.coopBudget);

  const housing = useMemo(
    () =>
      calcHousingImpact({
        yearsElapsed,
        subjektBudget: policyModules.subjektBudget,
        coopBudget: policyModules.coopBudget,
      }),
    [yearsElapsed, policyModules.subjektBudget, policyModules.coopBudget],
  );

  const cohorts = useMemo(
    () =>
      calcCohortExposure({
        displacedJobs,
        policyModules,
        yearsElapsed,
      }),
    [displacedJobs, policyModules, yearsElapsed],
  );

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold text-[#111111] flex items-center gap-1.5">
            <Home className="w-4 h-4 text-[#D52B1E]" />
            <span>{t('tab3.housingTitle')}</span>
          </h3>
          <p className="text-xs text-[#575B5F]">{t('tab3.housingSubtitle')}</p>
        </div>

        <div className="flex items-center gap-2">
          <div
            role="tablist"
            aria-label={t('tab3.horizonLabel')}
            className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs"
          >
            <button
              type="button"
              role="tab"
              aria-selected={horizon === '2027_2030'}
              onClick={() => setHorizon('2027_2030')}
              className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                horizon === '2027_2030'
                  ? 'bg-[#D52B1E] text-white'
                  : 'text-[#575B5F] hover:text-[#111111]'
              }`}
            >
              {t('tab3.horizonShort')}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={horizon === '2035_2045'}
              onClick={() => setHorizon('2035_2045')}
              className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                horizon === '2035_2045'
                  ? 'bg-[#D52B1E] text-white'
                  : 'text-[#575B5F] hover:text-[#111111]'
              }`}
            >
              {t('tab3.horizonLong')}
            </button>
          </div>

          <CitationBadge
            sourceId="swiss-econ-housing-2026"
            metricLabel={t('tab3.housingTitle')}
            metricValue={formatChfBn(housing.netFiscalCost, lang, 2)}
            onInspect={onInspect}
          />
        </div>
      </div>

      {/* Housing Shield Split Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="slider-subjektBudget" className="font-semibold text-[#111111]">
              {t('tab3.subjektLabel')}
            </label>
            <span className="font-bold tabular-nums text-[#0F8B78]">
              {formatChfBn(policyModules.subjektBudget, lang, 1)} / yr
            </span>
          </div>
          <input
            id="slider-subjektBudget"
            type="range"
            min={0}
            max={2.5}
            step={0.1}
            value={policyModules.subjektBudget}
            onChange={(e) => onUpdatePolicyModule('subjektBudget', Number(e.target.value))}
            className="w-full accent-[#D52B1E]"
          />
          <p className="text-[11px] text-[#575B5F]">{t('tab3.subjektMeta')}</p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="slider-coopBudget" className="font-semibold text-[#111111]">
              {t('tab3.coopLabel')}
            </label>
            <span className="font-bold tabular-nums text-[#D97706]">
              {formatChfBn(policyModules.coopBudget, lang, 1)} / yr
            </span>
          </div>
          <input
            id="slider-coopBudget"
            type="range"
            min={0}
            max={2.5}
            step={0.1}
            value={policyModules.coopBudget}
            onChange={(e) => onUpdatePolicyModule('coopBudget', Number(e.target.value))}
            className="w-full accent-[#D52B1E]"
          />
          <p className="text-[11px] text-[#575B5F]">{t('tab3.coopMeta')}</p>
        </div>
      </div>

      {/* UX Guardrail: Construction Lag Alert */}
      {showLagAlert && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs text-amber-950"
        >
          <AlertTriangle className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
          <p className="leading-relaxed font-medium">{t('tab3.constructionLagAlert')}</p>
        </div>
      )}

      {/* Housing Impact KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200">
          <div className="text-[11px] text-[#575B5F]">{t('tab3.effectiveRelief')}</div>
          <div className="text-sm font-bold tabular-nums text-[#0F8B78]">
            {formatChfBn(housing.totalEffectiveRelief, lang, 2)}
          </div>
        </div>
        <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
          <div className="text-[11px] text-[#575B5F]">{t('tab3.coopMaturityLabel')}</div>
          <div className="text-sm font-bold tabular-nums text-[#111111]">
            {Math.round(housing.coopMaturity * 100)}%
          </div>
        </div>
        <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200">
          <div className="text-[11px] text-[#575B5F]">{t('tab3.netFiscalCost')}</div>
          <div className="text-sm font-bold tabular-nums text-[#D97706]">
            {formatChfBn(housing.netFiscalCost, lang, 2)}
          </div>
        </div>
        <div className="p-2.5 rounded-lg bg-blue-50 border border-blue-200">
          <div className="text-[11px] text-[#575B5F]">{t('tab3.delayedElSavings')}</div>
          <div className="text-sm font-bold tabular-nums text-[#1A73E8]">
            -{formatChfBn(cohorts.delayedElSavingsBn, lang, 2)}
          </div>
        </div>
      </div>

      {/* 6-Cohort Exposure Matrix */}
      <div className="space-y-2 pt-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-xs font-bold text-[#111111] flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5 text-[#575B5F]" />
            <span>{t('tab3.cohortMatrixTitle')}</span>
          </h4>
          <span className="text-[11px] font-semibold text-[#575B5F]">
            {t('tab3.multiJobUptake', { pct: cohorts.multiJobUptakePct })}
          </span>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-[#575B5F] border-b border-slate-200">
              <tr>
                <th className="py-2 px-3 font-semibold">{t('tab3.colCohort')}</th>
                <th className="py-2 px-3 font-semibold text-right">{t('tab3.colWeight')}</th>
                <th className="py-2 px-3 font-semibold text-right">{t('tab3.colWorkers')}</th>
                <th className="py-2 px-3 font-semibold text-right">{t('tab3.colBvgMult')}</th>
                <th className="py-2 px-3 font-semibold text-right">{t('tab3.colRentMult')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {cohorts.rows.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50/70">
                  <td className="py-1.5 px-3 font-medium text-[#111111]">
                    {t(`tab3.cohorts.${row.id}`)}
                  </td>
                  <td className="py-1.5 px-3 text-right tabular-nums">
                    {Math.round(row.weight * 100)}%
                  </td>
                  <td className="py-1.5 px-3 text-right tabular-nums">
                    {formatNumber(row.workers, lang, 0)}
                  </td>
                  <td className="py-1.5 px-3 text-right tabular-nums font-semibold">
                    {row.bvgMult.toFixed(2)}×
                  </td>
                  <td className="py-1.5 px-3 text-right tabular-nums">
                    {row.rentMult.toFixed(2)}×
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
