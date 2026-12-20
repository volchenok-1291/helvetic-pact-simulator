import { useTranslation } from 'react-i18next';
import { BvgCliffCalculator } from './BvgCliffCalculator';
import { CareSafetyPanel } from './CareSafetyPanel';

interface CitizenImpactTabProps {
  use2027Thresholds: boolean;
  onInspect: (sourceId: string, metricLabel?: string, metricValue?: string) => void;
}

export function CitizenImpactTab({
  use2027Thresholds,
  onInspect,
}: CitizenImpactTabProps) {
  const { t } = useTranslation();

  return (
    <div className="space-y-4">
      <h2 className="text-base font-bold text-[#111111]">{t('tab3.title')}</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <BvgCliffCalculator
          use2027Thresholds={use2027Thresholds}
          onInspect={onInspect}
        />
        <CareSafetyPanel onInspect={onInspect} />
      </div>
    </div>
  );
}
