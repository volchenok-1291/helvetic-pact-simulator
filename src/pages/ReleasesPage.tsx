import { Calendar, CheckCircle2, Tag } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { RELEASES } from '../data/releases';
import { SWISS_LOCALE_MAP, type SupportedLang } from '../i18n';
import { Link } from '../router/Router';

export function ReleasesPage() {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language as SupportedLang) || 'en';
  const locale = SWISS_LOCALE_MAP[lang] ?? 'en-CH';

  const formatDate = (iso: string) =>
    new Intl.DateTimeFormat(locale, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(new Date(`${iso}T00:00:00Z`));

  return (
    <div className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <header className="space-y-3 border-b border-slate-200 pb-6">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-50 text-[#D52B1E] border border-red-200">
          <Tag className="w-3.5 h-3.5" />
          <span>{t('releases.badge')}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#111111]">
          {t('releases.title')}
        </h1>
        <p className="text-sm sm:text-base text-[#575B5F] leading-relaxed">
          {t('releases.subtitle')}
        </p>
      </header>

      <div className="space-y-5">
        {RELEASES.map((rel) => (
          <section
            key={rel.version}
            className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="px-2.5 py-1 rounded-md bg-[#D52B1E] text-white text-xs font-bold tabular-nums">
                  {rel.version}
                </span>
                <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                  {t('releases.statusReleased')}
                </span>
              </div>
              <span className="inline-flex items-center gap-1 text-xs text-[#575B5F]">
                <Calendar className="w-3.5 h-3.5" />
                <span>{formatDate(rel.date)}</span>
              </span>
            </div>

            <div className="space-y-1.5">
              <h2 className="text-lg font-bold text-[#111111]">
                {rel.title[lang] ?? rel.title.en}
              </h2>
              <p className="text-sm text-[#575B5F] leading-relaxed">
                {rel.summary[lang] ?? rel.summary.en}
              </p>
            </div>

            <ul className="space-y-2 pt-1">
              {(rel.highlights[lang] ?? rel.highlights.en).map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#111111]">
                  <CheckCircle2 className="w-4 h-4 text-[#0F8B78] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-[#111111]">{t('releases.nextTitle')}</h3>
            <p className="text-xs text-[#575B5F]">{t('releases.nextDesc')}</p>
          </div>
          <Link
            to="/feedback"
            className="inline-flex items-center justify-center px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:border-[#D52B1E] text-xs font-semibold text-[#111111] shrink-0"
          >
            {t('releases.shareFeedbackCta')}
          </Link>
        </div>
      </div>
    </div>
  );
}
