import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight, BookOpen, X } from 'lucide-react';
import type {
  AdvancedStatutoryParams,
  AnnualFlowResult,
  PrimaryLevers,
} from '../../engine/types';
import { Link } from '../../router/Router';
import { KpiRibbon } from './KpiRibbon';
import { PrimarySliders } from './PrimarySliders';
import { SankeyFlowChart } from './SankeyFlowChart';

const TOUR_DISMISSED_KEY = 'hps_tab1_tour_dismissed_v1';

interface MoneyFlowsTabProps {
  current: AnnualFlowResult;
  baseline: AnnualFlowResult;
  levers: PrimaryLevers;
  advanced: AdvancedStatutoryParams;
  onChangeYear: (year: number) => void;
  onUpdateLever: <K extends keyof PrimaryLevers>(key: K, value: PrimaryLevers[K]) => void;
  onUpdateAdvanced: <K extends keyof AdvancedStatutoryParams>(
    key: K,
    value: AdvancedStatutoryParams[K],
  ) => void;
  onInspect: (sourceId: string, metricLabel?: string, metricValue?: string) => void;
}

export function MoneyFlowsTab({
  current,
  baseline,
  levers,
  advanced,
  onChangeYear,
  onUpdateLever,
  onUpdateAdvanced,
  onInspect,
}: MoneyFlowsTabProps) {
  const { t } = useTranslation();
  const [tourDismissed, setTourDismissed] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(TOUR_DISMISSED_KEY) === '1';
    } catch {
      return false;
    }
  });

  const handleDismissTour = () => {
    setTourDismissed(true);
    try {
      window.localStorage.setItem(TOUR_DISMISSED_KEY, '1');
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  };

  return (
    <div className="space-y-3">
      {!tourDismissed && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-red-200 bg-red-50/70 px-3 py-2 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <BookOpen className="w-4 h-4 shrink-0 text-[#D52B1E]" />
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 min-w-0">
              <span className="font-semibold text-[#111111]">{t('tab1.tourTitle')}</span>
              <span className="text-[#575B5F]">{t('tab1.tourDesc')}</span>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0 ml-auto">
            <Link
              to="/guide"
              className="inline-flex items-center gap-1 rounded-md bg-[#D52B1E] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#b52217] transition-colors"
            >
              <span>{t('tab1.tourCta')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleDismissTour}
              aria-label={t('tab1.tourDismiss')}
              title={t('tab1.tourDismiss')}
              className="rounded p-1 text-[#575B5F] hover:text-[#111111] hover:bg-red-100/70 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
      <KpiRibbon current={current} baseline={baseline} onInspect={onInspect} />
      <SankeyFlowChart
        data={current}
        onChangeYear={onChangeYear}
        onInspect={onInspect}
      />
      <PrimarySliders
        levers={levers}
        advanced={advanced}
        onUpdateLever={onUpdateLever}
        onUpdateAdvanced={onUpdateAdvanced}
        onInspect={onInspect}
      />
    </div>
  );
}
