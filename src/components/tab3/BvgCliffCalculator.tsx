import { useMemo, useState } from 'react';
import type { EChartsCoreOption } from 'echarts/core';
import { useTranslation } from 'react-i18next';
import { calculateBvgCliff } from '../../engine/bvgCalculator';
import { formatChf, type SupportedLang } from '../../i18n';
import { CitationBadge } from '../common/CitationBadge';
import { EChartCanvas } from '../common/EChartCanvas';

interface BvgCliffCalculatorProps {
  use2027Thresholds: boolean;
  onInspect: (sourceId: string, metricLabel?: string, metricValue?: string) => void;
}

export function BvgCliffCalculator({
  use2027Thresholds,
  onInspect,
}: BvgCliffCalculatorProps) {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language as SupportedLang) || 'en';

  const [displacementAge, setDisplacementAge] = useState(45);
  const [annualSalaryChf, setAnnualSalaryChf] = useState(135000);
  const [currentBalanceChf, setCurrentBalanceChf] = useState(220000);
  const [useSuperMandatory22, setUseSuperMandatory22] = useState(false);
  const [vestedReturnPct, setVestedReturnPct] = useState(0.5);
  const [portableBvgEnabled, setPortableBvgEnabled] = useState(true);

  const result = useMemo(
    () =>
      calculateBvgCliff({
        displacementAge,
        annualSalaryChf,
        currentBalanceChf,
        useSuperMandatory22,
        vestedReturnPct,
        realFundReturnPct: 2.0,
        portableBvgEnabled,
        use2027Thresholds,
      }),
    [
      displacementAge,
      annualSalaryChf,
      currentBalanceChf,
      useSuperMandatory22,
      vestedReturnPct,
      portableBvgEnabled,
      use2027Thresholds,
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
        ...(portableBvgEnabled
          ? [
              {
                name: t('tab3.seriesPortable'),
                type: 'line',
                smooth: true,
                lineStyle: { width: 2.5, color: '#0F8B78' },
                itemStyle: { color: '#0F8B78' },
                data: result.points.map((p) => p.portableBvgChf),
              },
            ]
          : []),
      ],
    };
  }, [result, portableBvgEnabled, t]);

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
          <div className="text-[11px] text-[#575B5F]">{t('tab3.annuityLoss')}</div>
          <div className="text-base font-bold tabular-nums text-[#111111]">
            {formatChf(result.annualAnnuityLossChf, lang)} / yr
          </div>
        </div>
        <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200">
          <div className="text-[11px] text-[#575B5F]">{t('tab3.portableRecovery')}</div>
          <div className="text-base font-bold tabular-nums text-[#0F8B78]">
            +{formatChf(result.recoveredByPortableChf, lang)}
          </div>
        </div>
      </div>

      <EChartCanvas option={option} heightClassName="h-[260px]" />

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
            min={60000}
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

        <div className="space-y-1">
          <div className="flex justify-between">
            <span className="font-medium">{t('tab3.vestedReturn')}</span>
            <span className="font-bold tabular-nums">{vestedReturnPct.toFixed(1)}%</span>
          </div>
          <input
            type="range"
            min={0.0}
            max={2.0}
            step={0.1}
            value={vestedReturnPct}
            onChange={(e) => setVestedReturnPct(Number(e.target.value))}
            className="w-full accent-[#D52B1E]"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2 pt-1 text-xs">
        <label className="inline-flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={useSuperMandatory22}
            onChange={(e) => setUseSuperMandatory22(e.target.checked)}
            className="accent-[#D52B1E]"
          />
          <span>{t('tab3.superMandatory')}</span>
        </label>
        <label className="inline-flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={portableBvgEnabled}
            onChange={(e) => setPortableBvgEnabled(e.target.checked)}
            className="accent-[#D52B1E]"
          />
          <span>{t('tab3.portableToggle')}</span>
        </label>
      </div>
    </section>
  );
}
