import { ArrowRight, BookOpen } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from '../router/Router';

const GUIDE_SECTIONS = [
  {
    id: 'quick-start',
    titleKey: 'guide.sec1Title',
    bodyKey: 'guide.sec1Body',
    ctaTo: '/simulator?tab=flows',
    ctaKey: 'guide.sec1Cta',
  },
  {
    id: 'sankey',
    titleKey: 'guide.sec2Title',
    bodyKey: 'guide.sec2Body',
    ctaTo: '/simulator?tab=flows',
    ctaKey: 'guide.sec2Cta',
  },
  {
    id: 'presets',
    titleKey: 'guide.sec3Title',
    bodyKey: 'guide.sec3Body',
    ctaTo: '/simulator?tab=trajectory',
    ctaKey: 'guide.sec3Cta',
  },
  {
    id: 'citizen-lab',
    titleKey: 'guide.sec4Title',
    bodyKey: 'guide.sec4Body',
    ctaTo: '/simulator?tab=citizen',
    ctaKey: 'guide.sec4Cta',
  },
  {
    id: 'sharing-bi',
    titleKey: 'guide.sec5Title',
    bodyKey: 'guide.sec5Body',
    ctaTo: '/simulator?tab=policy',
    ctaKey: 'guide.sec5Cta',
  },
];

export function GuidePage() {
  const { t } = useTranslation();

  return (
    <div className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <header className="space-y-3 border-b border-slate-200 pb-6">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-50 text-[#D52B1E] border border-red-200">
          <BookOpen className="w-3.5 h-3.5" />
          <span>{t('guide.badge')}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#111111]">
          {t('guide.title')}
        </h1>
        <p className="text-sm sm:text-base text-[#575B5F] leading-relaxed">
          {t('guide.subtitle')}
        </p>
      </header>

      <div className="space-y-5">
        {GUIDE_SECTIONS.map((sec, idx) => (
          <section
            key={sec.id}
            className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-3"
          >
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-6 rounded-full bg-[#D52B1E] text-white text-xs font-bold flex items-center justify-center shrink-0">
                {idx + 1}
              </span>
              <h2 className="text-base sm:text-lg font-bold text-[#111111]">
                {t(sec.titleKey)}
              </h2>
            </div>
            <p className="text-sm text-[#575B5F] leading-relaxed">
              {t(sec.bodyKey)}
            </p>
            <div>
              <Link
                to={sec.ctaTo}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D52B1E] hover:underline"
              >
                <span>{t(sec.ctaKey)}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
