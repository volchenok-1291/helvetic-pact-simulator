import { useTranslation } from 'react-i18next';
import type { AnnualFlowResult } from '../../engine/types';
import { formatChfBn, formatNumber, type SupportedLang } from '../../i18n';
import { CitationBadge } from '../common/CitationBadge';

interface KpiRibbonProps {
  current: AnnualFlowResult;
  baseline: AnnualFlowResult;
  onInspect: (sourceId: string, metricLabel?: string, metricValue?: string) => void;
}

export function KpiRibbon({ current, baseline, onInspect }: KpiRibbonProps) {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language as SupportedLang) || 'en';

  const volDelta = Math.round((current.totalVolumeBn - baseline.totalVolumeBn) * 10) / 10;
  const payDelta = Math.round((current.payrollSharePct - baseline.payrollSharePct) * 10) / 10;
  const capDelta = Math.round((current.capitalPressurePct - baseline.capitalPressurePct) * 10) / 10;
  const gapDelta = Math.round((current.netFiscalGapBn - baseline.netFiscalGapBn) * 10) / 10;

  const cards = [
    {
      label: t('tab1.kpiTotalVolume'),
      value: formatChfBn(current.totalVolumeBn, lang, 1),
      delta: `${volDelta >= 0 ? '+' : ''}${formatNumber(volDelta, lang, 1)} ${t('tab1.vsBaseline')}`,
      deltaPositive: volDelta <= 0,
      sourceId: 'efv-budget-2027',
    },
    {
      label: t('tab1.kpiPayrollShare'),
      value: `${formatNumber(current.payrollSharePct, lang, 1)}%`,
      delta: `${payDelta >= 0 ? '+' : ''}${formatNumber(payDelta, lang, 1)} pp ${t('tab1.vsBaseline')}`,
      deltaPositive: payDelta >= 0,
      sourceId: 'bfs-sake-2026',
    },
    {
      label: t('tab1.kpiCapitalPressure'),
      value: `${formatNumber(current.capitalPressurePct, lang, 1)}%`,
      delta: `${capDelta >= 0 ? '+' : ''}${formatNumber(capDelta, lang, 1)} pp ${t('tab1.vsBaseline')}`,
      deltaPositive: capDelta <= 0,
      sourceId: 'compenswiss-2025',
    },
    {
      label: t('tab1.kpiNetGap'),
      value: `${current.netFiscalGapBn >= 0 ? '+' : ''}${formatChfBn(current.netFiscalGapBn, lang, 1)}`,
      delta: `${gapDelta >= 0 ? '+' : ''}${formatNumber(gapDelta, lang, 1)} ${t('tab1.vsBaseline')}`,
      subLabel: t('tab1.kpiNetGapSub', { year: current.year }),
      tooltip: t('tab1.kpiNetGapTooltip'),
      deltaPositive: current.netFiscalGapBn >= 0,
      sourceId: 'ch-vote-nov2026',
    },
  ];

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      {cards.map((card) => (
        <div
          key={card.label}
          title={card.tooltip}
          className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs flex flex-col justify-between gap-1.5"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#575B5F]">{card.label}</span>
            <CitationBadge
              sourceId={card.sourceId}
              metricLabel={card.label}
              metricValue={card.value}
              onInspect={onInspect}
            />
          </div>
          <div className="text-2xl font-bold tabular-nums tracking-tight text-[#111111]">
            {card.value}
          </div>
          <div className="flex items-center justify-between gap-2 text-[11px]">
            <span
              className={`font-semibold tabular-nums ${
                card.deltaPositive ? 'text-emerald-700' : 'text-[#D93025]'
              }`}
            >
              {card.delta}
            </span>
          </div>
          {card.subLabel && (
            <div className="text-[11px] text-[#575B5F] leading-tight border-t border-slate-100 pt-1">
              {card.subLabel}
            </div>
          )}
        </div>
      ))}
    </section>
  );
}
