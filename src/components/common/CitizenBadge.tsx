import { useTranslation } from 'react-i18next';

interface CitizenBadgeProps {
  compact?: boolean;
}

export function CitizenBadge({ compact = false }: CitizenBadgeProps) {
  const { t } = useTranslation();
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-50 text-amber-900 font-medium ${
        compact ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-0.5 text-xs'
      }`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-amber-600" aria-hidden="true" />
      {t('app.citizenProposedBadge')}
    </span>
  );
}
