import { Info } from 'lucide-react';

interface CitationBadgeProps {
  sourceId: string;
  metricLabel?: string;
  metricValue?: string;
  onInspect: (sourceId: string, metricLabel?: string, metricValue?: string) => void;
  ariaLabel?: string;
}

export function CitationBadge({
  sourceId,
  metricLabel,
  metricValue,
  onInspect,
  ariaLabel,
}: CitationBadgeProps) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onInspect(sourceId, metricLabel, metricValue);
      }}
      title={metricLabel ? `${metricLabel} — Inspect source` : 'Inspect source'}
      aria-label={ariaLabel ?? `Inspect source for ${metricLabel ?? sourceId}`}
      className="inline-flex items-center justify-center w-5 h-5 rounded-full text-[#575B5F] hover:text-[#D52B1E] hover:bg-red-50 transition-colors focus-visible:outline-2 focus-visible:outline-[#D52B1E]"
    >
      <Info className="w-3.5 h-3.5" />
    </button>
  );
}
