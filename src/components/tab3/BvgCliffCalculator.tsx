import { useMemo, useState } from 'react';
import type { EChartsCoreOption } from 'echarts/core';
import { Info } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { calculateBvgCliff } from '../../engine/bvgCalculator';
import type { CoordMode, SurgicalPolicyModules } from '../../engine/types';
import { formatChf, type SupportedLang } from '../../i18n';
import { CitationBadge } from '../common/CitationBadge';
import { EChartCanvas } from '../common/EChartCanvas';

interface BvgCliffCalculatorProps {
  use2027Thresholds: boolean;
  policyModules: SurgicalPolicyModules;
  onUpdatePolicyModule: <K extends keyof SurgicalPolicyModules>(
    key: K,
    value: SurgicalPolicyModules[K],
  ) => void;
  onInspect: (sourceId: string, metricLabel?: string, metricValue?: string) => void;
}

const COORD_MODES: CoordMode[] = ['flat', 'prorated', 'percent20'];

export function BvgCliffCalculator({
  use2027Thresholds,
  policyModules,
  onUpdatePolicyModule,
  onInspect,
}: BvgCliffCalculatorProps) {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language as SupportedLang) || 'en';

  const [displacementAge, setDisplacementAge] = useState(45);
  const [annualSalaryChf, setAnnualSalaryChf] = useState(135000);
  const [currentBalanceChf, setCurrentBalanceChf] = useState(220000);
  const [jobsCount, setJobsCount] = useState(1);
  const [pensumPct, setPensumPct] = useState(100);
  const [useSuperMandatory22, setUseSuperMandatory22] = useState(false);

  const result = useMemo(
    () =>
      calculateBvgCliff({
        displacementAge,
        annualSalaryChf,
        currentBalanceChf,
        useSuperMandatory22,
        vestedReturnPct: policyModules.vestedEquityDefault ? 4.5 : 0.75,
        realFundReturnPct: use2027Thresholds ? 2.0 : 1.25,
        use2027Thresholds,
        jobsCount,
        pensum: pensumPct / 100,
        autoArt46: policyModules.autoArt46,
        coordMode: policyModules.coordMode,
        alvBvgCreditRate: policyModules.alvBvgCreditRate,
        vestedEquityDefault: policyModules.vestedEquityDefault,
      }),
    [
      displacementAge,
      annualSalaryChf,
      currentBalanceChf,
      useSuperMandatory22,
      use2027Thresholds,
      jobsCount,
      pensumPct,
      policyModules.autoArt46,
      policyModules.coordMode,
      policyModules.alvBvgCreditRate,
      policyModules.vestedEquityDefault,
    ],
  );

  const option = useMemo<EChartsCoreOption>(() => {
    const ages = result.points.map((p) => String(p.age));
    return {
      tooltip: { trigger: 'axis' },
      legend: { bottom: 0 },
      grid: { left: 60, right: 20, top: 20, bottom: 45 },
      xAxis: { type: 'category', data: ages, name: t('tab3.axisAge') },
      yAxis: {
        type: 'value',
        axisLabel: {
          formatter: (v: number) => `${Math.round(v / 1000)}k`,
        },
      },
      series: [
        {
          name: t('tab3.seriesUninterrupted'),
          type: 'line',
          smooth: true,
          lineStyle: { width: 2.5, color: '#1A73E8' },
          itemStyle: { color: '#1A73E8' },
          data: result.points.map((p) => p.uninterruptedChf),
        },
        {
          name: t('tab3.seriesVested'),
          type: 'line',
          smooth: true,
          lineStyle: { width: 2.5, color: '#D93025', type: 'dashed' },
          itemStyle: { color: '#D93025' },
          data: result.points.map((p) => p.displacedVestedChf),
        },
        {
          name: t('tab3.seriesSurgicalReform'),
          type: 'line',
          smooth: true,
          lineStyle: { width: 2.5, color: '#0F8B78' },
          itemStyle: { color: '#0F8B78' },
          data: result.points.map((p) => p.portableBvgChf),
        },
      ],
    };
  }, [result, t]);

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-[#111111]">{t('tab3.bvgTitle')}</h3>
          <p className="text-xs text-[#575B5F]">{t('tab3.bvgSubtitle')}</p>
        </div>
        <CitationBadge
          sourceId="bsv-bvg"
          metricLabel={t('tab3.bvgTitle')}
          metricValue={formatChf(result.capitalLossChf, lang)}
          onInspect={onInspect}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <div className="p-2.5 rounded-lg bg-red-50 border border-red-200">
          <div className="text-[11px] text-[#575B5F]">{t('tab3.capitalLoss')}</div>
          <div className="text-base font-bold tabular-nums text-[#D93025]">
            {formatChf(result.capitalLossChf, lang)}
          </div>
        </div>
        <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
          <div className="text-[11px] text-[#575B5F]">{t('tab3.insuredSalaryLabel')}</div>
          <div className="text-base font-bold tabular-nums text-[#111111]">
            {formatChf(result.coordinatedSalaryChf, lang)}
          </div>
        </div>
        <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200">
          <div className="text-[11px] text-[#575B5F]">{t('tab3.portableRecovery')}</div>
          <div className="text-base font-bold tabular-nums text-[#0F8B78]">
            +{formatChf(result.recoveredByPortableChf, lang)}
          </div>
        </div>
      </div>

      <EChartCanvas option={option} heightClassName="h-[240px]" />

      {/* Household & Career Parameters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="space-y-1">
          <div className="flex justify-between">
            <span className="font-medium">{t('tab3.dispAge')}</span>
            <span className="font-bold tabular-nums">{displacementAge}</span>
          </div>
          <input
            type="range"
            min={35}
            max={58}
            step={1}
            value={displacementAge}
            onChange={(e) => setDisplacementAge(Number(e.target.value))}
            className="w-full accent-[#D52B1E]"
          />
        </div>

        <div className="space-y-1">
          <div className="flex justify-between">
            <span className="font-medium">{t('tab3.salary')}</span>
            <span className="font-bold tabular-nums">{formatChf(annualSalaryChf, lang)}</span>
          </div>
          <input
            type="range"
            min={25000}
            max={220000}
            step={5000}
            value={annualSalaryChf}
            onChange={(e) => setAnnualSalaryChf(Number(e.target.value))}
            className="w-full accent-[#D52B1E]"
          />
        </div>

        <div className="space-y-1">
          <div className="flex justify-between">
            <span className="font-medium">{t('tab3.balance')}</span>
            <span className="font-bold tabular-nums">{formatChf(currentBalanceChf, lang)}</span>
          </div>
          <input
            type="range"
            min={50000}
            max={500000}
            step={10000}
            value={currentBalanceChf}
            onChange={(e) => setCurrentBalanceChf(Number(e.target.value))}
            className="w-full accent-[#D52B1E]"
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-1">
            <div className="flex justify-between">
              <span className="font-medium">{t('tab3.jobsCount')}</span>
              <span className="font-bold tabular-nums">{jobsCount}</span>
            </div>
            <input
              type="range"
              min={1}
              max={4}
              step={1}
              value={jobsCount}
              onChange={(e) => setJobsCount(Number(e.target.value))}
              className="w-full accent-[#D52B1E]"
            />
          </div>
          <div className="space-y-1">
            <div className="flex justify-between">
              <span className="font-medium">{t('tab3.pensumLabel')}</span>
              <span className="font-bold tabular-nums">{pensumPct}%</span>
            </div>
            <input
              type="range"
              min={20}
              max={100}
              step={10}
              value={pensumPct}
              onChange={(e) => setPensumPct(Number(e.target.value))}
              className="w-full accent-[#D52B1E]"
            />
          </div>
        </div>
      </div>

      {/* 3 Surgical BVG Levers */}
      <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 space-y-3 text-xs">
        <div className="font-bold text-[#111111]">{t('tab3.surgicalLeversTitle')}</div>

        {/* Lever 1: Automatic Art. 46 BVG Aggregation */}
        <label className="flex items-start gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={policyModules.autoArt46}
            onChange={(e) => onUpdatePolicyModule('autoArt46', e.target.checked)}
            className="mt-0.5 accent-[#D52B1E]"
          />
          <div className="space-y-0.5">
            <div className="font-semibold text-[#111111]">{t('tab3.autoArt46Label')}</div>
            <div className="text-[11px] text-[#575B5F]">
              {policyModules.autoArt46
                ? t('tab3.autoArt46ActiveDesc')
                : t('tab3.autoArt46OptInDesc')}
            </div>
          </div>
        </label>

        {/* Lever 2: Coordination Deduction Formula (3-way selector) */}
        <div className="space-y-1.5">
          <div className="font-semibold text-[#111111]">{t('tab3.coordModeLabel')}</div>
          <div className="grid grid-cols-3 gap-1.5" role="group" aria-label={t('tab3.coordModeLabel')}>
            {COORD_MODES.map((mode) => {
              const active = policyModules.coordMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => onUpdatePolicyModule('coordMode', mode)}
                  className={`px-2 py-1.5 rounded-md border text-[11px] font-semibold transition-colors ${
                    active
                      ? 'bg-[#D52B1E] text-white border-[#D52B1E]'
                      : 'bg-white text-[#111111] border-slate-200 hover:border-slate-400'
                  }`}
                >
                  {t(`tab3.coordModes.${mode}`)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Lever 3a: ALV / Retraining BVG Savings Credit (0% to 10%) */}
        <div className="space-y-1">
          <div className="flex justify-between">
            <span className="font-semibold text-[#111111]">{t('tab3.alvBvgCreditLabel')}</span>
            <span className="font-bold tabular-nums text-[#D52B1E]">
              {policyModules.alvBvgCreditRate}%
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={10}
            step={1}
            value={policyModules.alvBvgCreditRate}
            onChange={(e) => onUpdatePolicyModule('alvBvgCreditRate', Number(e.target.value))}
            className="w-full accent-[#D52B1E]"
          />
        </div>

        {/* Lever 3b: Vested Account Equity Default + Lump-Sum vs Annuity Note */}
        <label className="flex items-start gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={policyModules.vestedEquityDefault}
            onChange={(e) => onUpdatePolicyModule('vestedEquityDefault', e.target.checked)}
            className="mt-0.5 accent-[#D52B1E]"
          />
          <div className="space-y-0.5">
            <div className="font-semibold text-[#111111]">
              {t('tab3.vestedEquityLabel')}
            </div>
            <div className="text-[11px] text-[#575B5F]">
              {policyModules.vestedEquityDefault
                ? t('tab3.vestedEquityActive')
                : t('tab3.vestedCashDefault')}
            </div>
          </div>
        </label>

        <div className="flex items-start gap-2 rounded-md border border-slate-200 bg-white p-2 text-[11px] text-[#575B5F]">
          <Info className="w-3.5 h-3.5 text-[#1A73E8] shrink-0 mt-0.5" />
          <span>{t('tab3.vestedTradeoffNote')}</span>
        </div>

        <label className="inline-flex items-center gap-2 cursor-pointer pt-1">
          <input
            type="checkbox"
            checked={useSuperMandatory22}
            onChange={(e) => setUseSuperMandatory22(e.target.checked)}
            className="accent-[#D52B1E]"
          />
          <span>{t('tab3.superMandatory')}</span>
        </label>
      </div>
    </section>
  );
}
