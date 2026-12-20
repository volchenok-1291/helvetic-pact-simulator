import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Calendar, Clock, FileText } from 'lucide-react';
import { DIARY_ENTRIES, type DiarySeries } from '../data/diary';
import { SWISS_LOCALE_MAP, type SupportedLang } from '../i18n';
import { Link } from '../router/Router';

type SeriesFilter = 'all' | DiarySeries;

export function DiaryIndexPage() {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language as SupportedLang) || 'en';
  const locale = SWISS_LOCALE_MAP[lang] ?? 'en-CH';
  const [filter, setFilter] = useState<SeriesFilter>('all');

  const filteredEntries =
    filter === 'all'
      ? DIARY_ENTRIES
      : DIARY_ENTRIES.filter((entry) => entry.series === filter);

  const formatDate = (iso: string) =>
    new Intl.DateTimeFormat(locale, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(new Date(`${iso}T00:00:00Z`));

  return (
    <div className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      <header className="space-y-3 border-b border-slate-200 pb-6">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-50 text-[#D52B1E] border border-red-200">
          <FileText className="w-3.5 h-3.5" />
          <span>{t('diary.badge')}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#111111]">
          {t('diary.title')}
        </h1>
        <p className="text-sm sm:text-base text-[#575B5F] leading-relaxed">
          {t('diary.subtitle')}
        </p>

        <div className="flex flex-wrap items-center gap-2 pt-2" role="group" aria-label={t('diary.filterAria')}>
          {(['all', 'build-diary', 'journalistic'] as SeriesFilter[]).map((key) => {
            const active = filter === key;
            const labelKey =
              key === 'all'
                ? 'diary.filterAll'
                : key === 'build-diary'
                  ? 'diary.filterBuild'
                  : 'diary.filterJournalistic';
            return (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                  active
                    ? 'border-[#D52B1E] bg-[#D52B1E] text-white'
                    : 'border-slate-200 bg-white text-[#575B5F] hover:text-[#111111] hover:border-slate-300'
                }`}
              >
                {t(labelKey)}
              </button>
            );
          })}
        </div>
      </header>

      {filteredEntries.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-sm text-[#575B5F]">
          {t('diary.emptySeries')}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredEntries.map((entry) => (
            <article
              key={entry.slug}
              className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 hover:border-[#D52B1E] transition-colors space-y-3"
            >
              <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#575B5F]">
                <span className="px-2 py-0.5 rounded bg-slate-100 text-[#111111] font-semibold">
                  {entry.series === 'build-diary'
                    ? t('diary.seriesBuild')
                    : t('diary.seriesJournalistic')}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{formatDate(entry.publishedAt)}</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{t('diary.readingTime', { min: entry.readingTimeMin })}</span>
                </span>
              </div>

              <h2 className="text-lg font-bold text-[#111111]">
                <Link to={`/diary/${entry.slug}`} className="hover:text-[#D52B1E] transition-colors">
                  {entry.title[lang] ?? entry.title.en}
                </Link>
              </h2>

              <p className="text-sm text-[#575B5F] leading-relaxed">
                {entry.summary[lang] ?? entry.summary.en}
              </p>

              <div className="pt-1">
                <Link
                  to={`/diary/${entry.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D52B1E] hover:underline"
                >
                  <span>{t('diary.readEntry')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
