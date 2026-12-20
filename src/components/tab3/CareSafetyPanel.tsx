import { useMemo, useState } from 'react';
import type { EChartsCoreOption } from 'echarts/core';
import { useTranslation } from 'react-i18next';
import { calculateCareAndSafety } from '../../engine/careSafetyModel';
import { formatChf, formatNumber, type SupportedLang } from '../../i18n';
import { CitationBadge } from '../common/CitationBadge';
import { EChartCanvas } from '../common/EChartCanvas';

interface CareSafetyPanelProps {
  onInspect: (sourceId: string, metricLabel?: string, metricValue?: string) => void;
}

export function CareSafetyPanel({ onInspect }: CareSafetyPanelProps) {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language as SupportedLang) || 'en';

  const [quereinstiegTrainees, setQuereinstiegTrainees] = useState(2500);
  const [cantonGrantMonthlyChf, setCantonGrantMonthlyChf] = useState(600);
  const [exoskeletonGrantPct, setExoskeletonGrantPct] = useState(50);
  const [adoptingFirmsPct, setAdoptingFirmsPct] = useState(40);

  const care = useMemo(
    () =>
      calculateCareAndSafety({
        quereinstiegTrainees,
        cantonGrantMonthlyChf,
        exoskeletonGrantPct,
        adoptingFirmsPct,
      }),
    [quereinstiegTrainees, cantonGrantMonthlyChf, exoskeletonGrantPct, adoptingFirmsPct],
  );

  const option = useMemo<EChartsCoreOption>(
    () => ({
      tooltip: { trigger: 'axis' },
      grid: { left: 55, right: 16, top: 20, bottom: 32 },
      xAxis: {
        type: 'category',
        data: [
          t('tab3.barDomesticGrads'),
          t('tab3.barQuereinstieg'),
          t('tab3.barDemandLow'),
          t('tab3.barDemandHigh'),
        ],
      },
      yAxis: { type: 'value' },
      series: [
        {
          type: 'bar',
          barWidth: '46%',
          data: [
            { value: care.obsanDomesticGrads, itemStyle: { color: '#0F8B78' } },
            { value: care.obsanDomesticGrads + quereinstiegTrainees, itemStyle: { color: '#1A73E8' } },
            { value: care.obsanDemandLow, itemStyle: { color: '#D97706' } },
            { value: care.obsanDemandHigh, itemStyle: { color: '#D93025' } },
          ],
        },
      ],
    }),
    [care, quereinstiegTrainees, t],
  );

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-[#111111]">{t('tab3.careTitle')}</h3>
          <p className="text-xs text-[#575B5F]">{t('tab3.careSubtitle')}</p>
        </div>
        <CitationBadge
          sourceId="obsan-05-26"
          metricLabel={t('tab3.obsanDemand')}
          metricValue={`${formatNumber(care.obsanDemandLow, lang)}–${formatNumber(care.obsanDemandHigh, lang)}`}
          onInspect={onInspect}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200">
          <div className="text-[11px] text-[#575B5F]">{t('tab3.incomeShock')}</div>
          <div className="text-base font-bold tabular-nums text-amber-900">
            -{formatChf(care.annualIncomeShockChf, lang)} / yr
          </div>
        </div>
        <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
          <div className="text-[11px] text-[#575B5F]">{t('tab3.preventedCases')}</div>
          <div className="text-base font-bold tabular-nums text-[#111111]">
            {formatNumber(care.preventedCases, lang)}
          </div>
        </div>
        <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200">
          <div className="text-[11px] text-[#575B5F]">{t('tab3.savedPayouts')}</div>
          <div className="text-base font-bold tabular-nums text-[#0F8B78]">
            CHF {formatNumber(care.savedPayoutsMChf, lang, 1)}M
          </div>
        </div>
      </div>

      <EChartCanvas option={option} heightClassName="h-[260px]" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="space-y-1">
          <div className="flex justify-between">
            <span className="font-medium">{t('tab3.trainees')}</span>
            <span className="font-bold tabular-nums">{formatNumber(quereinstiegTrainees, lang)}</span>
          </div>
          <input
            type="range"
            min={0}
            max={15000}
            step={500}
            value={quereinstiegTrainees}
            onChange={(e) => setQuereinstiegTrainees(Number(e.target.value))}
            className="w-full accent-[#D52B1E]"
          />
        </div>

        <div className="space-y-1">
          <div className="flex justify-between">
            <span className="font-medium">{t('tab3.cantonGrant')}</span>
            <span className="font-bold tabular-nums">{formatChf(cantonGrantMonthlyChf, lang)}</span>
          </div>
          <input
            type="range"
            min={500}
            max={1500}
            step={50}
            value={cantonGrantMonthlyChf}
            onChange={(e) => setCantonGrantMonthlyChf(Number(e.target.value))}
            className="w-full accent-[#D52B1E]"
          />
        </div>

        <div className="space-y-1">
          <div className="flex justify-between">
            <span className="font-medium">{t('tab3.exoGrant')}</span>
            <span className="font-bold tabular-nums">{exoskeletonGrantPct}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={exoskeletonGrantPct}
            onChange={(e) => setExoskeletonGrantPct(Number(e.target.value))}
            className="w-full accent-[#D52B1E]"
          />
        </div>

        <div className="space-y-1">
          <div className="flex justify-between">
            <span className="font-medium">{t('tab3.firmAdoption')}</span>
            <span className="font-bold tabular-nums">{adoptingFirmsPct}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={adoptingFirmsPct}
            onChange={(e) => setAdoptingFirmsPct(Number(e.target.value))}
            className="w-full accent-[#D52B1E]"
          />
        </div>
      </div>
    </section>
  );
}
