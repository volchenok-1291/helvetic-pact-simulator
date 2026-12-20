import { useMemo } from 'react';
import type { EChartsCoreOption } from 'echarts/core';
import { useTranslation } from 'react-i18next';
import { computeWaterfallBridge } from '../../engine/policyEvents';
import type { ScenarioConfig } from '../../engine/types';
import { formatChfBn, type SupportedLang } from '../../i18n';
import { CitationBadge } from '../common/CitationBadge';
import { EChartCanvas } from '../common/EChartCanvas';

interface WaterfallBridgeChartProps {
  config: ScenarioConfig;
  onInspect: (sourceId: string, metricLabel?: string, metricValue?: string) => void;
}

export function WaterfallBridgeChart({ config, onInspect }: WaterfallBridgeChartProps) {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language as SupportedLang) || 'en';

  const bridge = useMemo(() => computeWaterfallBridge(config, 2035), [config]);

  const option = useMemo<EChartsCoreOption>(() => {
    const labels = bridge.steps.map((s) =>
      s.label.length > 26 ? `${s.label.slice(0, 24)}…` : s.label,
    );

    const placeholders: number[] = [];
    const positives: Array<{ value: number | '-'; itemStyle?: { color: string } }> = [];
    const negatives: Array<{ value: number | '-'; itemStyle?: { color: string } }> = [];

    let running = 0;
    for (const step of bridge.steps) {
      if (step.kind === 'start') {
        placeholders.push(0);
        positives.push({ value: '-' });
        negatives.push({ value: Math.abs(step.valueBn), itemStyle: { color: '#D93025' } });
        running = step.valueBn; // -25.1
      } else if (step.kind === 'end') {
        placeholders.push(0);
        if (step.valueBn >= 0) {
          positives.push({ value: step.valueBn, itemStyle: { color: '#0F8B78' } });
          negatives.push({ value: '-' });
        } else {
          positives.push({ value: '-' });
          negatives.push({ value: Math.abs(step.valueBn), itemStyle: { color: '#D97706' } });
        }
      } else {
        // Positive policy offset rising from negative running towards 0
        const base = Math.min(running, running + step.valueBn);
        placeholders.push(base < 0 ? 0 : base);
        positives.push({ value: step.valueBn, itemStyle: { color: '#1A73E8' } });
        negatives.push({ value: '-' });
        running += step.valueBn;
      }
    }

    // Standard signed bar waterfall
    const signedData = bridge.steps.map((step) => ({
      value: step.kind === 'end' ? step.valueBn : step.valueBn,
      itemStyle: {
        color:
          step.kind === 'start'
            ? '#D93025'
            : step.kind === 'end'
              ? step.valueBn >= -0.05
                ? '#0F8B78'
                : '#D97706'
              : '#1A73E8',
      },
    }));

    void placeholders;
    void positives;
    void negatives;

    return {
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        formatter: (params: Array<{ dataIndex: number }>) => {
          const idx = params[0]?.dataIndex ?? 0;
          const s = bridge.steps[idx];
          if (!s) return '';
          return `<div class="text-xs"><strong>${s.label}</strong><br/>Impact: ${s.valueBn >= 0 ? '+' : ''}${formatChfBn(s.valueBn, lang, 2)}<br/>Cumulative: ${formatChfBn(s.cumulativeBn, lang, 2)}</div>`;
        },
      },
      grid: { left: 52, right: 16, top: 20, bottom: 72 },
      xAxis: {
        type: 'category',
        data: labels,
        axisLabel: { rotate: 24, fontSize: 10 },
      },
      yAxis: { type: 'value', name: 'CHF Bn' },
      series: [
        {
          type: 'bar',
          barWidth: '52%',
          data: signedData,
        },
      ],
    };
  }, [bridge, lang]);

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-[#111111]">{t('tab4.waterfallTitle')}</h3>
          <p className="text-xs text-[#575B5F]">{t('tab4.waterfallSub')}</p>
        </div>
        <CitationBadge
          sourceId="efv-budget-2027"
          metricLabel={t('tab4.waterfallTitle')}
          metricValue={formatChfBn(bridge.remainingGapBn, lang, 1)}
          onInspect={onInspect}
        />
      </div>

      <div className="grid grid-cols-3 gap-2 text-xs">
        <div className="p-2 rounded bg-red-50 border border-red-200">
          <div className="text-[11px] text-[#575B5F]">4-Yr Stress Gap</div>
          <div className="font-bold tabular-nums text-[#D93025]">
            {formatChfBn(bridge.startingGapBn, lang, 1)}
          </div>
        </div>
        <div className="p-2 rounded bg-blue-50 border border-blue-200">
          <div className="text-[11px] text-[#575B5F]">Active Offsets</div>
          <div className="font-bold tabular-nums text-[#1A73E8]">
            +{formatChfBn(bridge.totalOffsetBn, lang, 1)}
          </div>
        </div>
        <div
          className={`p-2 rounded border ${
            bridge.remainingGapBn >= -0.05
              ? 'bg-emerald-50 border-emerald-200 text-[#0F8B78]'
              : 'bg-amber-50 border-amber-200 text-amber-900'
          }`}
        >
          <div className="text-[11px] text-[#575B5F]">Remaining Gap</div>
          <div className="font-bold tabular-nums">
            {formatChfBn(bridge.remainingGapBn, lang, 1)}
          </div>
        </div>
      </div>

      <EChartCanvas option={option} heightClassName="h-[340px]" />
    </section>
  );
}
