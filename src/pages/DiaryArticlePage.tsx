import { Fragment, type ReactNode, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, ArrowRight, Calendar, Clock, ExternalLink, Info, Play } from 'lucide-react';
import {
  DIARY_ENTRIES,
  getDiaryEntryMeta,
  loadDiaryArticleBody,
  type DiaryArticleBody,
} from '../data/diary';
import type { DiaryContentBlock } from '../data/diaryMarkdown';
import { VERIFIED_SOURCES } from '../data/sources';
import { SWISS_LOCALE_MAP, type SupportedLang } from '../i18n';
import { Link } from '../router/Router';
import { parseVideoSource } from '../utils/videoEmbed';

interface DiaryArticlePageProps {
  slug: string;
}

const SOURCE_BY_ID = new Map(VERIFIED_SOURCES.map((s) => [s.id, s]));

function renderInlineMarkdown(text: string): ReactNode[] {
  const tokens: ReactNode[] = [];
  const pattern = /(\[([^\]]+)\]\((https?:\/\/[^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(text.slice(lastIndex, match.index));
    }
    if (match[2] && match[3]) {
      tokens.push(
        <a
          key={`lnk-${keyIdx++}`}
          href={match[3]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#D52B1E] underline decoration-[#D52B1E]/40 hover:decoration-[#D52B1E]"
        >
          {match[2]}
        </a>,
      );
    } else if (match[4]) {
      tokens.push(
        <strong key={`b-${keyIdx++}`} className="font-semibold text-[#111111]">
          {renderInlineMarkdown(match[4])}
        </strong>,
      );
    } else if (match[5]) {
      tokens.push(
        <em key={`i-${keyIdx++}`} className="italic">
          {renderInlineMarkdown(match[5])}
        </em>,
      );
    } else if (match[6]) {
      tokens.push(
        <code
          key={`c-${keyIdx++}`}
          className="px-1 py-0.5 rounded bg-slate-100 text-[#111111] font-mono text-[0.9em]"
        >
          {match[6]}
        </code>,
      );
    }
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    tokens.push(text.slice(lastIndex));
  }
  return tokens;
}

function renderBlock(block: DiaryContentBlock, idx: number): ReactNode {
  switch (block.type) {
    case 'subheading':
      return (
        <h3 key={`sub-${idx}`} className="text-base sm:text-lg font-bold text-[#111111] pt-2">
          {renderInlineMarkdown(block.text)}
        </h3>
      );
    case 'paragraph':
      return (
        <p key={`p-${idx}`} className="text-sm sm:text-base text-[#575B5F] leading-relaxed">
          {renderInlineMarkdown(block.text)}
        </p>
      );
    case 'list': {
      const ListTag = block.ordered ? 'ol' : 'ul';
      const listClass = block.ordered
        ? 'list-decimal pl-5 space-y-2 text-sm sm:text-base text-[#575B5F] leading-relaxed'
        : 'list-disc pl-5 space-y-2 text-sm sm:text-base text-[#575B5F] leading-relaxed';
      return (
        <ListTag key={`list-${idx}`} className={listClass}>
          {block.items.map((item, itemIdx) => (
            <li key={itemIdx}>{renderInlineMarkdown(item)}</li>
          ))}
        </ListTag>
      );
    }
    case 'blockquote':
      return (
        <blockquote
          key={`bq-${idx}`}
          className="border-l-4 border-[#D52B1E]/60 bg-slate-50 rounded-r-lg px-4 py-3 space-y-2 text-sm text-[#575B5F] leading-relaxed"
        >
          {block.lines.map((line, lIdx) => (
            <p key={lIdx}>{renderInlineMarkdown(line)}</p>
          ))}
        </blockquote>
      );
    case 'table':
      return (
        <div key={`tbl-${idx}`} className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="min-w-full text-xs sm:text-sm text-left border-collapse">
            <thead className="bg-slate-50 text-[#111111] font-semibold border-b border-slate-200">
              <tr>
                {block.headers.map((h, hIdx) => (
                  <th key={hIdx} className="px-3 py-2 align-top">
                    {renderInlineMarkdown(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-[#575B5F]">
              {block.rows.map((row, rIdx) => (
                <tr key={rIdx} className="bg-white">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-3 py-2 align-top">
                      {renderInlineMarkdown(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'figure':
      return (
        <figure key={`fig-${idx}`} className="space-y-2">
          <img
            src={block.src}
            alt={block.alt}
            loading="lazy"
            className="max-w-full h-auto mx-auto rounded-lg border border-slate-200 bg-white"
          />
          <figcaption className="text-xs text-[#575B5F]">{block.alt}</figcaption>
        </figure>
      );
    default:
      return null;
  }
}

export function DiaryArticlePage({ slug }: DiaryArticlePageProps) {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language as SupportedLang) || 'en';
  const locale = SWISS_LOCALE_MAP[lang] ?? 'en-CH';
  const meta = getDiaryEntryMeta(slug);

  const [body, setBody] = useState<DiaryArticleBody | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<boolean>(false);
  const [videoLoaded, setVideoLoaded] = useState<boolean>(false);

  useEffect(() => {
    setVideoLoaded(false);
  }, [slug]);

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
  const showEnglishOriginalNote =
    lang !== 'en' && Array.isArray(meta.availableLangs) && !meta.availableLangs.includes(lang);

  const verifiedSources = (meta.sourceIds ?? [])
    .map((id) => SOURCE_BY_ID.get(id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const videoSource = parseVideoSource(meta.videoUrl);
  const entryTitle = meta.title[lang] ?? meta.title.en;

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

        {showEnglishOriginalNote && (
          <div className="flex items-start gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-[#575B5F]">
            <Info className="w-4 h-4 shrink-0 text-[#D52B1E] mt-0.5" />
            <span>{t('diary.englishOriginalNote')}</span>
          </div>
        )}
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
          {videoSource && (
            <section
              aria-label={t('diary.videoHeading')}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3"
            >
              {!videoLoaded ? (
                <div className="space-y-3">
                  {meta.videoPoster && (
                    <img
                      src={meta.videoPoster}
                      alt={entryTitle}
                      loading="lazy"
                      className="w-full max-h-80 object-cover rounded-lg border border-slate-200 bg-white"
                    />
                  )}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <p className="text-xs text-[#575B5F]">{t('diary.videoPrivacyNote')}</p>
                    <button
                      type="button"
                      onClick={() => setVideoLoaded(true)}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#D52B1E] hover:bg-[#B82218] text-white text-xs font-semibold transition-colors shrink-0"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>{t('diary.videoLoadCta')}</span>
                    </button>
                  </div>
                </div>
              ) : videoSource.kind === 'native' ? (
                <video
                  controls
                  preload="metadata"
                  poster={meta.videoPoster}
                  src={videoSource.src}
                  className="w-full rounded-lg border border-slate-200 bg-black"
                />
              ) : (
                <iframe
                  src={videoSource.src}
                  title={entryTitle}
                  allow="fullscreen; picture-in-picture"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  loading="lazy"
                  className="w-full aspect-video rounded-lg border border-slate-200 bg-black"
                />
              )}
            </section>
          )}

          {body.kicker && (
            <p className="text-xs font-semibold uppercase tracking-wide text-[#D52B1E]">
              {body.kicker}
            </p>
          )}

          {body.lead && (
            <p className="text-base text-[#111111] leading-relaxed font-medium">
              {renderInlineMarkdown(body.lead)}
            </p>
          )}

          {body.sections.map((section, sIdx) => (
            <section key={section.heading || `intro-${sIdx}`} className="space-y-3">
              {section.heading && (
                <h2 className="text-lg sm:text-xl font-bold text-[#111111]">
                  {renderInlineMarkdown(section.heading)}
                </h2>
              )}
              {section.blocks && section.blocks.length > 0
                ? section.blocks.map((block, bIdx) => (
                    <Fragment key={bIdx}>{renderBlock(block, bIdx)}</Fragment>
                  ))
                : section.paragraphs.map((p, i) => (
                    <p key={i} className="text-sm sm:text-base text-[#575B5F] leading-relaxed">
                      {renderInlineMarkdown(p)}
                    </p>
                  ))}
            </section>
          ))}
        </div>
      )}

      {verifiedSources.length > 0 && (
        <section className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wide text-[#111111]">
            {t('diary.verifiedSourcesHeading')}
          </h2>
          <div className="flex flex-wrap gap-2">
            {verifiedSources.map((src) => (
              <a
                key={src.id}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs text-[#111111] hover:border-[#D52B1E] hover:text-[#D52B1E] transition-colors"
              >
                <span>{src.institution}</span>
                <span className="text-[#575B5F]">({src.id})</span>
                <ExternalLink className="w-3 h-3 shrink-0" />
              </a>
            ))}
          </div>
        </section>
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
