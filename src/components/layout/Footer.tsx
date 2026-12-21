import { ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SHOW_ICUBE_BADGE } from '../../config/branding';
import { Link } from '../../router/Router';

interface FooterProps {
  onOpenAbout: () => void;
}

export function Footer({ onOpenAbout }: FooterProps) {
  const { t, i18n } = useTranslation();
  const romanshNote = t('footer.romanshNote');

  return (
    <footer className="border-t border-slate-200 bg-slate-50 mt-10">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-5 flex flex-col gap-3">
        <nav
          aria-label={t('nav.footerAria')}
          className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs border-b border-slate-200 pb-3"
        >
          <Link to="/" className="text-[#575B5F] hover:text-[#D52B1E] font-medium">
            {t('nav.home')}
          </Link>
          <Link to="/simulator" className="text-[#575B5F] hover:text-[#D52B1E] font-medium">
            {t('nav.simulator')}
          </Link>
          <Link to="/guide" className="text-[#575B5F] hover:text-[#D52B1E] font-medium">
            {t('nav.guide')}
          </Link>
          <Link to="/architecture" className="text-[#575B5F] hover:text-[#D52B1E] font-medium">
            {t('nav.architecture')}
          </Link>
          <Link to="/diary" className="text-[#575B5F] hover:text-[#D52B1E] font-medium">
            {t('nav.diary')}
          </Link>
          <Link to="/releases" className="text-[#575B5F] hover:text-[#D52B1E] font-medium">
            {t('nav.releases')}
          </Link>
          <Link to="/feedback" className="text-[#575B5F] hover:text-[#D52B1E] font-medium">
            {t('nav.feedback')}
          </Link>
        </nav>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="text-xs text-[#575B5F] space-y-1">
            <p className="font-medium text-[#111111]">{t('footer.attribution')}</p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://www.linkedin.com/in/tristan-trevissick-3ba843119/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#D52B1E] hover:underline font-medium"
              >
                <span>{t('footer.aboutCoCreator')}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onOpenAbout}
                className="text-[#111111] hover:text-[#D52B1E] hover:underline font-medium"
              >
                {t('app.about')}
              </button>
              <span aria-hidden="true">·</span>
              <span>{t('footer.licenses')}</span>
            </div>
            {i18n.language === 'rm' && romanshNote && (
              <p className="italic text-[11px] text-[#575B5F] pt-0.5">{romanshNote}</p>
            )}
          </div>

          {SHOW_ICUBE_BADGE && (
            <a
              href="https://icube-sa.ch"
              target="_blank"
              rel="noopener noreferrer"
              className="self-start md:self-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-200 bg-white text-xs font-semibold text-[#111111] hover:border-[#D52B1E] hover:text-[#D52B1E] transition-colors shrink-0 shadow-2xs"
            >
              <span className="w-2 h-2 rounded-full bg-[#D52B1E]" aria-hidden="true" />
              <span>{t('footer.poweredBy')}</span>
              <ExternalLink className="w-3 h-3 text-[#575B5F]" />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
