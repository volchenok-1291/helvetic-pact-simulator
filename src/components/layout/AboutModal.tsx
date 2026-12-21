import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { ExternalLink, X } from 'lucide-react';
import { SHOW_ICUBE_BADGE } from '../../config/branding';

interface AboutModalProps {
  open: boolean;
  onClose: () => void;
}

export function AboutModal({ open, onClose }: AboutModalProps) {
  const { t } = useTranslation();
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  if (!open) {
    return <dialog ref={dialogRef} className="hidden" />;
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="about-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        const r = dialog.getBoundingClientRect();
        if (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        ) {
          onClose();
        }
      }}
      className="m-auto w-[92vw] max-w-xl rounded-xl bg-white text-[#111111] shadow-2xl border border-slate-200 p-0"
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 bg-slate-50">
        <h1 id="about-modal-title" className="text-base font-bold text-[#111111]">
          {t('about.title')}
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

      <div className="p-5 space-y-4 text-sm leading-relaxed">
        <div className="p-3 rounded-lg border border-amber-200 bg-amber-50 text-amber-950">
          {t('about.citizenNote')}
        </div>

        <p className="text-[#111111]">{t('about.methodology')}</p>

        <p className="text-xs text-[#575B5F]">{t('about.licenses')}</p>

        <div className="pt-2 border-t border-slate-200 flex flex-col gap-2">
          <p className="text-xs font-medium text-[#111111]">{t('footer.attribution')}</p>
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <a
              href="https://www.linkedin.com/in/tristan-trevissick-3ba843119/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#D52B1E] hover:underline font-semibold"
            >
              <span>{t('footer.aboutCoCreator')}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            {SHOW_ICUBE_BADGE && (
              <a
                href="https://icube-sa.ch"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#111111] hover:text-[#D52B1E] hover:underline font-semibold"
              >
                <span>{t('footer.poweredBy')}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}
