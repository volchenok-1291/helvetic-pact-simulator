import type {
  AdvancedStatutoryParams,
  AnnualFlowResult,
  PrimaryLevers,
} from '../../engine/types';
import { KpiRibbon } from './KpiRibbon';
import { PrimarySliders } from './PrimarySliders';
import { SankeyFlowChart } from './SankeyFlowChart';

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
  return (
    <div className="space-y-3">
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
