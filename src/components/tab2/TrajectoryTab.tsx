import { useMemo } from 'react';
import type { EChartsCoreOption } from 'echarts/core';
import { useTranslation } from 'react-i18next';
import { ENTITY_COLORS } from '../../charts/echartsSetup';
import type { AnnualFlowResult, InputNodeId, OutputNodeId, StressTestResult } from '../../engine/types';
import { formatChfBn, type SupportedLang } from '../../i18n';
import { CitationBadge } from '../common/CitationBadge';
import { EChartCanvas } from '../common/EChartCanvas';

interface TrajectoryTabProps {
  trajectory: AnnualFlowResult[];
  baselineTrajectory: AnnualFlowResult[];
  stressTest: StressTestResult;
  onInspect: (sourceId: string, metricLabel?: string, metricValue?: string) => void;
}

const INPUT_KEYS: InputNodeId[] = ['Payroll', 'Taxes_VAT', 'Health_Prem', 'Capital_Deficit'];
const OUTPUT_KEYS: OutputNodeId[] = [
  'Pensions',
  'Healthcare',
  'Reserves_Admin',
  'Fam_Acc_EO',
  'Disability',
  'Social_EL',
  'Unemployment',
];

export function TrajectoryTab({
  trajectory,
  baselineTrajectory,
  stressTest,
  onInspect,
}: TrajectoryTabProps) {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language as SupportedLang) || 'en';
  const years = trajectory.map((d) => String(d.year));
  const ahv2035 = trajectory[trajectory.length - 1]?.ahvReserveBalanceBn ?? 0;

  const inputsOption = useMemo<EChartsCoreOption>(() => {
    const series = INPUT_KEYS.flatMap((key) => [
      {
        name: t(`nodes.${key}`),
        type: 'line',
        smooth: true,
        symbolSize: 5,
        lineStyle: { width: 2.5, color: ENTITY_COLORS[key] },
        itemStyle: { color: ENTITY_COLORS[key] },
        data: trajectory.map((d) => d.inputs[key]),
      },
      {
        name: `${t(`nodes.${key}`)} (${t('tab2.baseSuffix')})`,
        type: 'line',
        smooth: true,
        symbol: 'none',
        lineStyle: { width: 1.5, type: 'dashed', color: ENTITY_COLORS[key], opacity: 0.45 },
        itemStyle: { color: ENTITY_COLORS[key] },
        data: baselineTrajectory.map((d) => d.inputs[key]),
      },
    ]);

    return {
      tooltip: { trigger: 'axis' },
      legend: {
        type: 'scroll',
        bottom: 0,
        data: INPUT_KEYS.map((k) => t(`nodes.${k}`)),
      },
      grid: { left: 48, right: 20, top: 20, bottom: 48 },
      xAxis: { type: 'category', data: years },
      yAxis: { type: 'value', name: t('units.chfBn') },
      series,
    };
  }, [trajectory, baselineTrajectory, t, years]);

  const outputsOption = useMemo<EChartsCoreOption>(() => {
    const series = OUTPUT_KEYS.flatMap((key) => [
      {
        name: t(`nodes.${key}`),
        type: 'line',
        smooth: true,
        symbolSize: 5,
        lineStyle: { width: 2.5, color: ENTITY_COLORS[key] },
        itemStyle: { color: ENTITY_COLORS[key] },
        data: trajectory.map((d) => d.outputs[key]),
      },
      {
        name: `${t(`nodes.${key}`)} (${t('tab2.baseSuffix')})`,
        type: 'line',
        smooth: true,
        symbol: 'none',
        lineStyle: { width: 1.5, type: 'dashed', color: ENTITY_COLORS[key], opacity: 0.45 },
        itemStyle: { color: ENTITY_COLORS[key] },
        data: baselineTrajectory.map((d) => d.outputs[key]),
      },
    ]);

    return {
      tooltip: { trigger: 'axis' },
      legend: {
        type: 'scroll',
        bottom: 0,
        data: OUTPUT_KEYS.map((k) => t(`nodes.${k}`)),
      },
      grid: { left: 48, right: 20, top: 20, bottom: 48 },
      xAxis: { type: 'category', data: years },
      yAxis: { type: 'value', name: t('units.chfBn') },
      series,
    };
  }, [trajectory, baselineTrajectory, t, years]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold text-[#111111]">{t('tab2.title')}</h2>
            <CitationBadge
              sourceId="compenswiss-2025"
              metricLabel={t('tab2.reserveTitle')}
              metricValue={formatChfBn(ahv2035, lang, 1)}
              onInspect={onInspect}
            />
          </div>
          <p className="text-xs text-[#575B5F]">{t('tab2.reserveStart')}</p>
        </div>

        <div
          className={`px-3.5 py-2 rounded-lg border text-xs font-bold tabular-nums ${
            stressTest.ahvReserveExhaustionYear
              ? 'border-red-200 bg-red-50 text-[#D93025]'
              : 'border-emerald-200 bg-emerald-50 text-emerald-800'
          }`}
        >
          {stressTest.ahvReserveExhaustionYear
            ? t('tab2.reserveExhausted', { year: stressTest.ahvReserveExhaustionYear })
            : t('tab2.reserveSafe', { amount: ahv2035.toFixed(1) })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs space-y-2">
          <h3 className="text-xs font-bold text-[#111111]">{t('tab2.inputsChartTitle')}</h3>
          <EChartCanvas option={inputsOption} heightClassName="h-[360px]" />
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs space-y-2">
          <h3 className="text-xs font-bold text-[#111111]">{t('tab2.outputsChartTitle')}</h3>
          <EChartCanvas option={outputsOption} heightClassName="h-[360px]" />
        </section>
      </div>
    </div>
  );
}
