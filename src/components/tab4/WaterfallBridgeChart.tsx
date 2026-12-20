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
    const labels = bridge.steps.map((s) => {
      const translated = t(`tab4.events.${s.id}.short`, { defaultValue: '' });
      if (translated) return translated;
      return s.label.length > 16 ? `${s.label.slice(0, 14)}…` : s.label;
    });

    const negBase: Array<number | '-'> = [];
    const negVisible: Array<{ value: number | '-'; itemStyle?: { color: string }; labelText?: string }> = [];
    const posBase: Array<number | '-'> = [];
    const posVisible: Array<{ value: number | '-'; itemStyle?: { color: string }; labelText?: string }> = [];

    let prevCum = 0;

    for (const step of bridge.steps) {
      if (step.kind === 'start') {
        negBase.push(0);
        negVisible.push({
          value: step.valueBn,
          itemStyle: { color: '#D93025' },
          labelText: step.valueBn.toFixed(1),
        });
        posBase.push('-');
        posVisible.push({ value: '-' });
        prevCum = step.cumulativeBn;
      } else if (step.kind === 'end') {
        if (step.valueBn < -0.05) {
          negBase.push(0);
          negVisible.push({
            value: step.valueBn,
            itemStyle: { color: '#D97706' },
            labelText: step.valueBn.toFixed(1),
          });
          posBase.push('-');
          posVisible.push({ value: '-' });
        } else {
          negBase.push('-');
          negVisible.push({ value: '-' });
          posBase.push(0);
          posVisible.push({
            value: Math.abs(step.valueBn) < 0.05 ? 0.25 : step.valueBn,
            itemStyle: { color: '#0F8B78' },
            labelText: (Math.abs(step.valueBn) < 0.05 ? 0 : step.valueBn).toFixed(1),
          });
        }
      } else {
        const nextCum = step.cumulativeBn;
        const delta = step.valueBn;
        if (prevCum < 0 && nextCum <= 0) {
          negBase.push(nextCum);
          negVisible.push({
            value: -delta,
            itemStyle: { color: '#1A73E8' },
            labelText: `+${delta.toFixed(1)}`,
          });
          posBase.push('-');
          posVisible.push({ value: '-' });
        } else if (prevCum < 0 && nextCum > 0) {
          negBase.push(0);
          negVisible.push({
            value: prevCum,
            itemStyle: { color: '#1A73E8' },
            labelText: '',
          });
          posBase.push(0);
          posVisible.push({
            value: nextCum,
            itemStyle: { color: '#1A73E8' },
            labelText: `+${delta.toFixed(1)}`,
          });
        } else {
          negBase.push('-');
          negVisible.push({ value: '-' });
          posBase.push(prevCum);
          posVisible.push({
            value: delta,
            itemStyle: { color: '#1A73E8' },
            labelText: `+${delta.toFixed(1)}`,
          });
        }
        prevCum = nextCum;
      }
    }

    return {
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        formatter: (params: Array<{ dataIndex: number }>) => {
          const idx = params[0]?.dataIndex ?? 0;
          const s = bridge.steps[idx];
          if (!s) return '';
          const stepTitle =
            s.kind === 'start'
              ? t('tab4.stressGapCard')
              : s.kind === 'end'
                ? t('tab4.remainingGapCard')
                : t(`tab4.events.${s.id}.name`, { defaultValue: s.label });
          return `<div class="text-xs"><strong>${stepTitle}</strong><br/>${t('tab4.tooltipImpact')}: ${s.valueBn >= 0 ? '+' : ''}${formatChfBn(s.valueBn, lang, 2)}<br/>${t('tab4.tooltipCumulative')}: ${formatChfBn(s.cumulativeBn, lang, 2)}</div>`;
        },
      },
      grid: { left: 48, right: 16, top: 24, bottom: 52 },
      xAxis: {
        type: 'category',
        data: labels,
        axisLabel: { rotate: 15, fontSize: 11, interval: 0 },
      },
      yAxis: {
        type: 'value',
        name: t('units.chfBn'),
        min: (value: { min: number }) => Math.min(-28, Math.floor(value.min)),
      },
      series: [
        {
          name: 'stack_neg_base',
          type: 'bar',
          stack: 'neg',
          silent: true,
          itemStyle: { borderColor: 'transparent', color: 'transparent' },
          emphasis: { itemStyle: { borderColor: 'transparent', color: 'transparent' } },
          data: negBase,
        },
        {
          name: 'stack_neg_bar',
          type: 'bar',
          stack: 'neg',
          barWidth: '48%',
          label: {
            show: true,
            position: 'top',
            fontSize: 10,
            fontWeight: 600,
            color: '#111111',
            formatter: (p: { data?: { labelText?: string } }) => p.data?.labelText ?? '',
          },
          data: negVisible,
        },
        {
          name: 'stack_pos_base',
          type: 'bar',
          stack: 'pos',
          barGap: '-100%',
          silent: true,
          itemStyle: { borderColor: 'transparent', color: 'transparent' },
          emphasis: { itemStyle: { borderColor: 'transparent', color: 'transparent' } },
          data: posBase,
        },
        {
          name: 'stack_pos_bar',
          type: 'bar',
          stack: 'pos',
          barWidth: '48%',
          label: {
            show: true,
            position: 'top',
            fontSize: 10,
            fontWeight: 600,
            color: '#111111',
            formatter: (p: { data?: { labelText?: string } }) => p.data?.labelText ?? '',
          },
          data: posVisible,
        },
      ],
    };
  }, [bridge, lang, t]);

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
          <div className="text-[11px] text-[#575B5F]">{t('tab4.stressGapCard')}</div>
          <div className="font-bold tabular-nums text-[#D93025]">
            {formatChfBn(bridge.startingGapBn, lang, 1)}
          </div>
        </div>
        <div className="p-2 rounded bg-blue-50 border border-blue-200">
          <div className="text-[11px] text-[#575B5F]">{t('tab4.activeOffsetsCard')}</div>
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
          <div className="text-[11px] text-[#575B5F]">{t('tab4.remainingGapCard')}</div>
          <div className="font-bold tabular-nums">
            {formatChfBn(bridge.remainingGapBn, lang, 1)}
          </div>
        </div>
      </div>

      <EChartCanvas option={option} heightClassName="h-[340px]" />
    </section>
  );
}
