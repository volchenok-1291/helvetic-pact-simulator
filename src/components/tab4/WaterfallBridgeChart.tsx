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

const SHORT_EVENT_LABELS: Record<string, string> = {
  stress_gap_start: 'Stress Gap',
  remaining_gap_end: 'Remaining Gap',
  pact2_wave1: 'Wave 1 (2027)',
  pact2_wave2: 'Wave 2 (2029)',
  pact2_wave3: 'Wave 3 (2031)',
  five_pillar_vat: 'VAT (+2pp)',
  five_pillar_cit: 'Fed. CIT (+3pp)',
  five_pillar_compute_micro: 'Compute/Micro',
  five_pillar_cit_capture: 'CIT Capture',
  five_pillar_cap_gains: 'Cap. Gains',
  dc_power_tax: 'DC Power Tax',
  maschv_safety_grant: 'MaschV Grant',
  nursing_safe_staffing: 'Nursing Mandate',
};

function getConciseLabel(id: string, fullLabel: string): string {
  if (SHORT_EVENT_LABELS[id]) return SHORT_EVENT_LABELS[id];
  return fullLabel.length > 16 ? `${fullLabel.slice(0, 14)}…` : fullLabel;
}

export function WaterfallBridgeChart({ config, onInspect }: WaterfallBridgeChartProps) {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language as SupportedLang) || 'en';

  const bridge = useMemo(() => computeWaterfallBridge(config, 2035), [config]);

  const option = useMemo<EChartsCoreOption>(() => {
    const labels = bridge.steps.map((s) => getConciseLabel(s.id, s.label));

    // True cumulative waterfall using paired negative & positive stacks
    const negBase: Array<number | '-'> = [];
    const negVisible: Array<{ value: number | '-'; itemStyle?: { color: string }; labelText?: string }> = [];
    const posBase: Array<number | '-'> = [];
    const posVisible: Array<{ value: number | '-'; itemStyle?: { color: string }; labelText?: string }> = [];

    let prevCum = 0;

    for (const step of bridge.steps) {
      if (step.kind === 'start') {
        negBase.push(0);
        negVisible.push({
          value: step.valueBn, // -25.1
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
          // Step upward from prevCum toward nextCum (both <= 0)
          negBase.push(nextCum);
          negVisible.push({
            value: -delta,
            itemStyle: { color: '#1A73E8' },
            labelText: `+${delta.toFixed(1)}`,
          });
          posBase.push('-');
          posVisible.push({ value: '-' });
        } else if (prevCum < 0 && nextCum > 0) {
          // Crosses zero: negative portion from prevCum to 0, positive portion from 0 to nextCum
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
          // Both >= 0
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
          return `<div class="text-xs"><strong>${s.label}</strong><br/>Impact: ${s.valueBn >= 0 ? '+' : ''}${formatChfBn(s.valueBn, lang, 2)}<br/>Cumulative: ${formatChfBn(s.cumulativeBn, lang, 2)}</div>`;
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
        name: 'CHF Bn',
        min: (value: { min: number }) => Math.min(-28, Math.floor(value.min)),
      },
      series: [
        {
          name: 'NegBase',
          type: 'bar',
          stack: 'neg',
          silent: true,
          itemStyle: { borderColor: 'transparent', color: 'transparent' },
          emphasis: { itemStyle: { borderColor: 'transparent', color: 'transparent' } },
          data: negBase,
        },
        {
          name: 'NegBar',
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
          name: 'PosBase',
          type: 'bar',
          stack: 'pos',
          barGap: '-100%',
          silent: true,
          itemStyle: { borderColor: 'transparent', color: 'transparent' },
          emphasis: { itemStyle: { borderColor: 'transparent', color: 'transparent' } },
          data: posBase,
        },
        {
          name: 'PosBar',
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
