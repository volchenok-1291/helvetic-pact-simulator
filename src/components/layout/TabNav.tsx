import { useTranslation } from 'react-i18next';
import {
  Activity,
  GitBranch,
  Landmark,
  Network,
  Users,
} from 'lucide-react';
import type { ActiveTab } from '../../state/useSimulatorStore';

interface TabNavProps {
  activeTab: ActiveTab;
  onChangeTab: (tab: ActiveTab) => void;
}

const TABS: Array<{ id: ActiveTab; labelKey: string; Icon: typeof Activity }> = [
  { id: 'flows', labelKey: 'tabs.moneyFlows', Icon: GitBranch },
  { id: 'trajectory', labelKey: 'tabs.trajectory', Icon: Activity },
  { id: 'citizen', labelKey: 'tabs.citizenLab', Icon: Users },
  { id: 'policy', labelKey: 'tabs.policyBi', Icon: Landmark },
  { id: 'lineage', labelKey: 'tabs.lineageMap', Icon: Network },
];

export function TabNav({ activeTab, onChangeTab }: TabNavProps) {
  const { t } = useTranslation();

  return (
    <nav
      aria-label="Simulator sections"
      className="border-b border-slate-200 bg-slate-50/70"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 flex overflow-x-auto gap-1 sm:gap-2 no-scrollbar">
        {TABS.map(({ id, labelKey, Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onChangeTab(id)}
              aria-current={active ? 'page' : undefined}
              className={`shrink-0 inline-flex items-center gap-2 px-3.5 py-2.5 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
                active
                  ? 'border-[#D52B1E] text-[#D52B1E] bg-white'
                  : 'border-transparent text-[#575B5F] hover:text-[#111111] hover:bg-white/60'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{t(labelKey)}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
