import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react';
import {
  DIARY_ENTRIES,
  getDiaryEntryMeta,
  loadDiaryArticleBody,
  type DiaryArticleBody,
} from '../data/diary';
import { SWISS_LOCALE_MAP, type SupportedLang } from '../i18n';
import { Link } from '../router/Router';

interface DiaryArticlePageProps {
  slug: string;
}

export function DiaryArticlePage({ slug }: DiaryArticlePageProps) {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language as SupportedLang) || 'en';
  const locale = SWISS_LOCALE_MAP[lang] ?? 'en-CH';
  const meta = getDiaryEntryMeta(slug);

  const [body, setBody] = useState<DiaryArticleBody | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<boolean>(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setLoadError(false);

    if (!meta) {
      setBody(null);
      setLoading(false);
      return () => {
        cancelled = true;
      };
    }

    loadDiaryArticleBody(slug, lang)
      .then((loaded) => {
        if (cancelled) return;
        setBody(loaded);
        setLoading(false);
      })
      .catch(() => {
        if (cancelled) return;
        setBody(null);
        setLoadError(true);
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [slug, lang, meta]);

  if (!meta) {
    return (
      <div className="max-w-3xl w-full mx-auto px-4 sm:px-6 py-10 space-y-4">
        <Link
          to="/diary"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D52B1E] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{t('diary.backToIndex')}</span>
        </Link>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 space-y-2">
          <h1 className="text-xl font-bold text-[#111111]">{t('diary.notFoundTitle')}</h1>
          <p className="text-sm text-[#575B5F]">{t('diary.notFoundDesc')}</p>
        </div>
      </div>
    );
  }

  const idx = DIARY_ENTRIES.findIndex((e) => e.slug === slug);
  const prevEntry = idx > 0 ? DIARY_ENTRIES[idx - 1] : null;
  const nextEntry = idx >= 0 && idx < DIARY_ENTRIES.length - 1 ? DIARY_ENTRIES[idx + 1] : null;

  const formattedDate = new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(`${meta.publishedAt}T00:00:00Z`));

  return (
    <article className="max-w-3xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <div className="space-y-4 border-b border-slate-200 pb-6">
        <Link
          to="/diary"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D52B1E] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{t('diary.backToIndex')}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#575B5F]">
          <span className="px-2 py-0.5 rounded bg-slate-100 text-[#111111] font-semibold">
            {meta.series === 'build-diary'
              ? t('diary.seriesBuild')
              : t('diary.seriesJournalistic')}
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            <span>{formattedDate}</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            <span>{t('diary.readingTime', { min: meta.readingTimeMin })}</span>
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-[#111111] leading-tight">
          {meta.title[lang] ?? meta.title.en}
        </h1>
      </div>

      {loading && (
        <div className="py-6 text-sm text-[#575B5F]">{t('diary.loadingArticle')}</div>
      )}

      {!loading && (loadError || !body) && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950">
          {t('diary.loadError')}
        </div>
      )}

      {!loading && body && (
        <div className="space-y-6">
          <p className="text-base text-[#111111] leading-relaxed font-medium">
            {body.lead}
          </p>

          {body.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="text-lg sm:text-xl font-bold text-[#111111]">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, i) => (
                <p key={i} className="text-sm sm:text-base text-[#575B5F] leading-relaxed">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>
      )}

      <nav
        aria-label={t('diary.articleNavAria')}
        className="border-t border-slate-200 pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        {prevEntry ? (
          <Link
            to={`/diary/${prevEntry.slug}`}
            className="rounded-xl border border-slate-200 p-4 hover:border-[#D52B1E] transition-colors space-y-1"
          >
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#575B5F]">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{t('diary.previousEntry')}</span>
            </span>
            <p className="text-sm font-bold text-[#111111]">
              {prevEntry.title[lang] ?? prevEntry.title.en}
            </p>
          </Link>
        ) : (
          <div />
        )}

        {nextEntry && (
          <Link
            to={`/diary/${nextEntry.slug}`}
            className="rounded-xl border border-slate-200 p-4 hover:border-[#D52B1E] transition-colors space-y-1 sm:text-right"
          >
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#575B5F] sm:justify-end">
              <span>{t('diary.nextEntry')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
            <p className="text-sm font-bold text-[#111111]">
              {nextEntry.title[lang] ?? nextEntry.title.en}
            </p>
          </Link>
        )}
      </nav>
    </article>
  );
}
