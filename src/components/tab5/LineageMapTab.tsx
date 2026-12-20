import { useMemo, useState } from 'react';
import type { EChartsCoreOption } from 'echarts/core';
import { ExternalLink, Search } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { VERIFIED_SOURCES } from '../../data/sources';
import type { LineageGroup } from '../../engine/types';
import { EChartCanvas } from '../common/EChartCanvas';

interface LineageMapTabProps {
  onInspect: (sourceId: string, metricLabel?: string, metricValue?: string) => void;
}

type GroupFilter = 'all' | LineageGroup;

const GROUP_COLORS: Record<LineageGroup, string> = {
  'Official Federal/Cantonal': '#0F8B78',
  'Academic/Industry Study': '#1A73E8',
  'Citizen-Proposed Scenario': '#D97706',
};

const GROUP_KEY_MAP: Record<LineageGroup, string> = {
  'Official Federal/Cantonal': 'tab5.groups.official',
  'Academic/Industry Study': 'tab5.groups.study',
  'Citizen-Proposed Scenario': 'tab5.groups.scenario',
};

const CATEGORY_KEY_MAP: Record<string, string> = {
  'Labor Market & AI Exposure': 'tab5.categories.labor',
  'Social Security & Public Finances': 'tab5.categories.social',
  'Taxes, Compute, Energy & Sovereign AI': 'tab5.categories.taxes',
  'Healthcare, Nursing & Safety': 'tab5.categories.care',
  'Direct Democracy & 2027 Levers': 'tab5.categories.democracy',
  'Citizen-Proposed Scenarios': 'tab5.categories.scenarios',
};

export function LineageMapTab({ onInspect }: LineageMapTabProps) {
  const { t } = useTranslation();
  const [groupFilter, setGroupFilter] = useState<GroupFilter>('all');
  const [query, setQuery] = useState('');

  const filteredSources = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VERIFIED_SOURCES.filter((s) => {
      if (groupFilter !== 'all' && s.lineageGroup !== groupFilter) return false;
      if (!q) return true;
      return (
        s.institution.toLowerCase().includes(q) ||
        s.documentTitle.toLowerCase().includes(q) ||
        s.keyFigures.toLowerCase().includes(q) ||
        s.thematicCategory.toLowerCase().includes(q)
      );
    });
  }, [groupFilter, query]);

  const treeOption = useMemo<EChartsCoreOption>(() => {
    const groups: LineageGroup[] = [
      'Official Federal/Cantonal',
      'Academic/Industry Study',
      'Citizen-Proposed Scenario',
    ];

    const children = groups
      .map((grp) => {
        const items = filteredSources.filter((s) => s.lineageGroup === grp);
        if (items.length === 0) return null;

        const categories = Array.from(new Set(items.map((i) => i.thematicCategory)));
        return {
          name: `${t(GROUP_KEY_MAP[grp])} (${items.length})`,
          itemStyle: { color: GROUP_COLORS[grp], borderColor: GROUP_COLORS[grp] },
          children: categories.map((cat) => ({
            name: t(CATEGORY_KEY_MAP[cat] ?? cat, { defaultValue: cat }),
            itemStyle: { color: GROUP_COLORS[grp] },
            children: items
              .filter((i) => i.thematicCategory === cat)
              .map((src) => ({
                name: `${src.institution}: ${src.documentTitle}`,
                sourceId: src.id,
                itemStyle: { color: GROUP_COLORS[grp] },
              })),
          })),
        };
      })
      .filter(Boolean);

    return {
      tooltip: {
        trigger: 'item',
        triggerOn: 'mousemove',
      },
      series: [
        {
          type: 'tree',
          data: [
            {
              name: t('tab5.treeRoot'),
              itemStyle: { color: '#D52B1E', borderColor: '#D52B1E' },
              children,
            },
          ],
          top: '4%',
          left: '16%',
          bottom: '4%',
          right: '28%',
          symbolSize: 8,
          initialTreeDepth: 2,
          expandAndCollapse: true,
          roam: true,
          label: {
            position: 'left',
            verticalAlign: 'middle',
            align: 'right',
            fontSize: 11,
            lineHeight: 14,
            width: 170,
            overflow: 'break',
            color: '#111111',
          },
          leaves: {
            label: {
              position: 'right',
              verticalAlign: 'middle',
              align: 'left',
              fontSize: 11,
              lineHeight: 14,
              width: 220,
              overflow: 'break',
            },
          },
          emphasis: { focus: 'descendant' },
        },
      ],
    };
  }, [filteredSources, t]);

  const filterButtons: Array<{ id: GroupFilter; label: string }> = [
    { id: 'all', label: `${t('tab5.filterAll')} (${VERIFIED_SOURCES.length})` },
    { id: 'Official Federal/Cantonal', label: t('tab5.filterOfficial') },
    { id: 'Academic/Industry Study', label: t('tab5.filterStudy') },
    { id: 'Citizen-Proposed Scenario', label: t('tab5.filterScenario') },
  ];

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs space-y-3">
        <div>
          <h2 className="text-base font-bold text-[#111111]">{t('tab5.title')}</h2>
          <p className="text-xs text-[#575B5F]">{t('tab5.subtitle', { count: VERIFIED_SOURCES.length })}</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {filterButtons.map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setGroupFilter(btn.id)}
                className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${
                  groupFilter === btn.id
                    ? 'bg-[#D52B1E] text-white border-[#D52B1E]'
                    : 'bg-slate-50 text-[#111111] border-slate-200 hover:bg-slate-100'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-3.5 h-3.5 text-[#575B5F] absolute left-2.5 top-2.5" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('tab5.searchPlaceholder')}
              className="w-full pl-8 pr-3 py-1.5 text-xs rounded-md border border-slate-200 bg-slate-50"
            />
          </div>
        </div>

        <EChartCanvas
          option={treeOption}
          heightClassName="h-[460px]"
          onChartClick={(params) => {
            const d = params.data as Record<string, unknown> | undefined;
            if (d && typeof d.sourceId === 'string') {
              onInspect(d.sourceId);
            }
          }}
        />
      </div>

      {/* Accessible Clickable Source Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {filteredSources.map((src) => (
          <div
            key={src.id}
            className="rounded-lg border border-slate-200 bg-white p-3 flex flex-col justify-between gap-2 hover:border-slate-300"
          >
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold text-[#575B5F]">
                  {src.institution} · {src.dataVintage}
                </span>
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: GROUP_COLORS[src.lineageGroup] }}
                />
              </div>
              <button
                type="button"
                onClick={() => onInspect(src.id)}
                className="text-left text-xs font-bold text-[#111111] hover:text-[#D52B1E]"
              >
                {src.documentTitle}
              </button>
              <p className="text-[11px] text-[#575B5F] line-clamp-2">{src.keyFigures}</p>
            </div>
            <a
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#D52B1E] hover:underline"
            >
              <span>{t('drawer.openPrimary')}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
