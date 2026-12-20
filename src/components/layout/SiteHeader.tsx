import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Menu, X } from 'lucide-react';
import type { SupportedLang } from '../../i18n';
import { Link, useRouter, type AppRoute } from '../../router/Router';

const LANGUAGES: SupportedLang[] = ['en', 'fr', 'de', 'it', 'rm'];

interface NavItem {
  to: string;
  labelKey: string;
  isActive: (route: AppRoute) => boolean;
}

const NAV_ITEMS: NavItem[] = [
  {
    to: '/simulator',
    labelKey: 'nav.simulator',
    isActive: (r) => r.name === 'simulator',
  },
  {
    to: '/guide',
    labelKey: 'nav.guide',
    isActive: (r) => r.name === 'guide',
  },
  {
    to: '/architecture',
    labelKey: 'nav.architecture',
    isActive: (r) => r.name === 'architecture',
  },
  {
    to: '/diary',
    labelKey: 'nav.diary',
    isActive: (r) => r.name === 'diary-index' || r.name === 'diary-article',
  },
  {
    to: '/releases',
    labelKey: 'nav.releases',
    isActive: (r) => r.name === 'releases',
  },
  {
    to: '/feedback',
    labelKey: 'nav.feedback',
    isActive: (r) => r.name === 'feedback',
  },
];

export function SiteHeader() {
  const { t, i18n } = useTranslation();
  const { route, pathname } = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="border-b border-slate-200 bg-white sticky top-0 z-30">
      <div className="max-w-[1380px] mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2">
        {/* Brand */}
        <Link
          to="/"
          aria-current={route.name === 'home' ? 'page' : undefined}
          className="flex items-center gap-2 min-w-0 shrink group"
        >
          <div
            className="w-7 h-7 rounded bg-[#D52B1E] flex items-center justify-center shrink-0 shadow-xs"
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white">
              <path d="M9.5 4h5v5.5H20v5h-5.5V20h-5v-5.5H4v-5h5.5z" />
            </svg>
          </div>
          <span className="text-sm sm:text-base font-bold tracking-tight text-[#111111] group-hover:text-[#D52B1E] transition-colors truncate">
            {t('app.title')}
          </span>
        </Link>

        {/* Desktop Primary Navigation */}
        <nav
          aria-label={t('nav.primaryAria')}
          className="hidden lg:flex items-center gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const active = item.isActive(route);
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-red-50 text-[#D52B1E]'
                    : 'text-[#575B5F] hover:text-[#111111] hover:bg-slate-100'
                }`}
              >
                {t(item.labelKey)}
              </Link>
            );
          })}
        </nav>

        {/* Language Switcher & Mobile Menu Toggle */}
        <div className="flex items-center gap-1.5 shrink-0">
          <div
            className="inline-flex rounded-md border border-slate-200 bg-slate-50 p-0.5"
            role="group"
            aria-label={t('nav.languageSwitcherAria')}
          >
            {LANGUAGES.map((lng) => {
              const active = i18n.language === lng;
              return (
                <button
                  key={lng}
                  type="button"
                  onClick={() => i18n.changeLanguage(lng)}
                  className={`px-1.5 sm:px-2 py-1 text-[11px] sm:text-xs font-semibold uppercase rounded transition-colors ${
                    active
                      ? 'bg-[#D52B1E] text-white shadow-xs'
                      : 'text-[#575B5F] hover:text-[#111111]'
                  }`}
                >
                  {lng}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={t('nav.toggleMenu')}
            aria-expanded={menuOpen}
            className="lg:hidden inline-flex items-center justify-center p-1.5 rounded-md border border-slate-200 bg-white text-[#111111] hover:bg-slate-50"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {menuOpen && (
        <nav
          aria-label={t('nav.mobileAria')}
          className="lg:hidden border-t border-slate-200 bg-slate-50 px-3 py-2 flex flex-col gap-1"
        >
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            aria-current={route.name === 'home' ? 'page' : undefined}
            className={`px-3 py-2 rounded-md text-sm font-semibold transition-colors ${
              route.name === 'home'
                ? 'bg-red-50 text-[#D52B1E]'
                : 'text-[#111111] hover:bg-white'
            }`}
          >
            {t('nav.home')}
          </Link>
          {NAV_ITEMS.map((item) => {
            const active = item.isActive(route);
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                aria-current={active ? 'page' : undefined}
                className={`px-3 py-2 rounded-md text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-red-50 text-[#D52B1E]'
                    : 'text-[#111111] hover:bg-white'
                }`}
              >
                {t(item.labelKey)}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
