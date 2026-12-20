import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { ExternalLink, X } from 'lucide-react';
import type { InspectedSource } from '../../state/useSimulatorStore';

interface SourceDrawerProps {
  inspected: InspectedSource | null;
  onClose: () => void;
}

const DATA_TYPE_STYLES: Record<string, string> = {
  official_actual: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  official_forecast: 'bg-blue-50 text-blue-800 border-blue-200',
  industry_study: 'bg-purple-50 text-purple-800 border-purple-200',
  scenario_assumption: 'bg-amber-50 text-amber-900 border-amber-200',
};

export function SourceDrawer({ inspected, onClose }: SourceDrawerProps) {
  const { t } = useTranslation();
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (inspected && !dialog.open) {
      dialog.showModal();
    } else if (!inspected && dialog.open) {
      dialog.close();
    }
  }, [inspected]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const rect = dialog.getBoundingClientRect();
    const outside =
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom;
    if (outside) {
      onClose();
    }
  };

  if (!inspected) {
    return <dialog ref={dialogRef} className="hidden" />;
  }

  const { source, metricLabel, metricValue } = inspected;
  const badgeStyle =
    DATA_TYPE_STYLES[source.dataType] ?? 'bg-slate-100 text-slate-800 border-slate-200';

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="source-drawer-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
      className="m-0 ml-auto mt-auto md:mt-0 h-[82vh] md:h-screen w-full md:w-[440px] max-w-full rounded-t-2xl md:rounded-none bg-white text-[#111111] shadow-2xl border-l border-slate-200 p-0 open:flex flex-col"
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 bg-slate-50">
        <h1 id="source-drawer-title" className="text-sm font-bold text-[#111111]">
          {t('drawer.title')}
        </h1>
        <button
          type="button"
          onClick={onClose}
          autoFocus
          aria-label={t('app.close')}
          className="p-1.5 rounded-md text-[#575B5F] hover:text-[#111111] hover:bg-slate-200/70"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-5 overflow-y-auto space-y-4 flex-1">
        {metricLabel && (
          <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
            <div className="text-xs text-[#575B5F]">{metricLabel}</div>
            {metricValue && (
              <div className="text-lg font-bold tabular-nums text-[#111111] mt-0.5">
                {metricValue}
              </div>
            )}
          </div>
        )}

        <div>
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${badgeStyle}`}
          >
            {source.lineageGroup} ({source.dataType})
          </span>
          <h2 className="text-base font-bold text-[#111111] mt-2">
            {source.documentTitle}
          </h2>
        </div>

        <dl className="grid grid-cols-2 gap-3 text-xs border-y border-slate-200 py-3">
          <div>
            <dt className="text-[#575B5F]">{t('drawer.institution')}</dt>
            <dd className="font-semibold text-[#111111] mt-0.5">{source.institution}</dd>
          </div>
          <div>
            <dt className="text-[#575B5F]">{t('drawer.vintage')}</dt>
            <dd className="font-semibold text-[#111111] mt-0.5">{source.dataVintage}</dd>
          </div>
        </dl>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#575B5F]">
            {t('drawer.keyFigures')}
          </h3>
          <p className="text-sm text-[#111111] leading-relaxed mt-1.5">
            {source.keyFigures}
          </p>
        </div>
      </div>

      <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
        <a
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 w-full px-4 py-2 rounded-lg bg-[#D52B1E] hover:bg-[#B82218] text-white text-sm font-semibold transition-colors"
        >
          <span>{t('drawer.openPrimary')}</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </dialog>
  );
}
