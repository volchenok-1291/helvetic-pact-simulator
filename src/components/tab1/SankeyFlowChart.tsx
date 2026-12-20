import { useMemo, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Download } from 'lucide-react';
import type { EChartsCoreOption } from 'echarts/core';
import { ENTITY_COLORS, NODE_COLUMN_ORDER } from '../../charts/echartsSetup';
import type { AnnualFlowResult, SankeyNodeId } from '../../engine/types';
import { formatChfBn, type SupportedLang } from '../../i18n';
import { EChartCanvas, type EChartCanvasHandle } from '../common/EChartCanvas';
import { YearScrubber } from './YearScrubber';

interface SankeyFlowChartProps {
  data: AnnualFlowResult;
  onChangeYear: (year: number) => void;
  onInspect: (sourceId: string, metricLabel?: string, metricValue?: string) => void;
}

const NODE_SOURCE_MAP: Record<SankeyNodeId, string> = {
  Payroll: 'bfs-sake-2026',
  Taxes_VAT: 'efv-budget-2027',
  Health_Prem: 'obsan-05-26',
  Capital_Deficit: 'compenswiss-2025',
  BVG: 'bsv-bvg',
  AHV: 'ch-vote-nov2026',
  OKP: 'obsan-05-26',
  UVG_EO_FamZ: 'suva-uvg-2026',
  IV: 'bsv-contrib',
  EL_Social: 'skos-2027',
  ALV: 'seco-unemp-2026',
  Pensions: 'bfs-pensions-2024',
  Healthcare: 'obsan-05-26',
  Reserves_Admin: 'oak-bv-2026',
  Fam_Acc_EO: 'suva-uvg-2026',
  Disability: 'bsv-contrib',
  Social_EL: 'skos-2027',
  Unemployment: 'seco-unemp-2026',
};

export function SankeyFlowChart({
  data,
  onChangeYear,
  onInspect,
}: SankeyFlowChartProps) {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language as SupportedLang) || 'en';
  const chartRef = useRef<EChartCanvasHandle | null>(null);

  const option = useMemo<EChartsCoreOption>(() => {
    const activeNodeSet = new Set<SankeyNodeId>();
    for (const l of data.links) {
      activeNodeSet.add(l.source);
      activeNodeSet.add(l.target);
    }

    const nodes = NODE_COLUMN_ORDER.filter((id) => activeNodeSet.has(id)).map((id) => ({
      name: id,
      itemStyle: {
        color: ENTITY_COLORS[id],
        borderColor: ENTITY_COLORS[id],
      },
      label: {
        formatter: () => {
          const val =
            (data.inputs as Record<string, number>)[id] ??
            (data.institutions as Record<string, number>)[id] ??
            (data.outputs as Record<string, number>)[id] ??
            0;
          return `${t(`nodes.${id}`)} (${val.toFixed(1)})`;
        },
      },
    }));

    const links = data.links.map((l) => ({
      source: l.source,
      target: l.target,
      value: l.value,
      sourceId: l.sourceId,
      lineStyle: {
        color: ENTITY_COLORS[l.source],
        opacity: 0.28,
      },
    }));

    return {
      tooltip: {
        trigger: 'item',
        triggerOn: 'mousemove',
        formatter: (params: Record<string, unknown>) => {
          const d = params.data as Record<string, unknown> | undefined;
          if (!d) return '';
          if (params.dataType === 'edge') {
            const src = t(`nodes.${String(d.source)}`);
            const tgt = t(`nodes.${String(d.target)}`);
            const val = formatChfBn(Number(d.value ?? 0), lang, 1);
            return `<div class="text-xs"><strong>${src} → ${tgt}</strong><br/>${val}</div>`;
          }
          const id = String(d.name ?? params.name ?? '') as SankeyNodeId;
          const val =
            (data.inputs as Record<string, number>)[id] ??
            (data.institutions as Record<string, number>)[id] ??
            (data.outputs as Record<string, number>)[id] ??
            0;
          return `<div class="text-xs"><strong>${t(`nodes.${id}`)}</strong><br/>${formatChfBn(val, lang, 1)}</div>`;
        },
      },
      series: [
        {
          type: 'sankey',
          layout: 'none',
          layoutIterations: 0,
          left: 8,
          right: 185,
          top: 12,
          bottom: 12,
          nodeWidth: 14,
          nodeGap: 12,
          draggable: false,
          emphasis: {
            focus: 'adjacency',
          },
          label: {
            color: '#111111',
            fontSize: 11,
            fontWeight: 600,
          },
          data: nodes,
          links,
        },
      ],
    };
  }, [data, lang, t]);

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-3 shadow-2xs space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-2">
        <div className="flex-1 min-w-[260px]">
          <YearScrubber year={data.year} onChangeYear={onChangeYear} />
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() =>
              chartRef.current?.exportImage('png', `helvetic-pact-sankey-${data.year}.png`)
            }
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-200 text-xs font-medium text-[#111111] hover:bg-slate-50"
          >
            <Download className="w-3 h-3" />
            <span>{t('tab1.exportPng')}</span>
          </button>
          <button
            type="button"
            onClick={() =>
              chartRef.current?.exportImage('svg', `helvetic-pact-sankey-${data.year}.svg`)
            }
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-200 text-xs font-medium text-[#111111] hover:bg-slate-50"
          >
            <Download className="w-3 h-3" />
            <span>{t('tab1.exportSvg')}</span>
          </button>
        </div>
      </div>

      <EChartCanvas
        ref={chartRef}
        option={option}
        heightClassName="h-[430px] sm:h-[375px]"
        onChartClick={(params) => {
          const d = params.data as Record<string, unknown> | undefined;
          if (!d) return;
          if (params.dataType === 'edge' && typeof d.sourceId === 'string') {
            onInspect(
              d.sourceId,
              `${t(`nodes.${String(d.source)}`)} → ${t(`nodes.${String(d.target)}`)}`,
              formatChfBn(Number(d.value ?? 0), lang, 1),
            );
          } else if (typeof d.name === 'string') {
            const id = d.name as SankeyNodeId;
            onInspect(NODE_SOURCE_MAP[id] ?? 'bsv-contrib', t(`nodes.${id}`));
          }
        }}
      />
    </section>
  );
}
