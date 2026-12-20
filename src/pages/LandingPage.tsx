import { useTranslation } from 'react-i18next';
import {
  Activity,
  ArrowRight,
  BookOpen,
  Boxes,
  FileText,
  GitBranch,
  Landmark,
  MessageSquare,
  Network,
  Scale,
  Tag,
  Users,
} from 'lucide-react';
import { formatChfBn, type SupportedLang } from '../i18n';
import { Link } from '../router/Router';

const TAB_CARDS = [
  {
    to: '/simulator?tab=flows',
    titleKey: 'tabs.moneyFlows',
    descKey: 'landing.tabCardFlowsDesc',
    Icon: GitBranch,
    accent: '#D52B1E',
  },
  {
    to: '/simulator?tab=trajectory',
    titleKey: 'tabs.trajectory',
    descKey: 'landing.tabCardTrajectoryDesc',
    Icon: Activity,
    accent: '#1A73E8',
  },
  {
    to: '/simulator?tab=citizen',
    titleKey: 'tabs.citizenLab',
    descKey: 'landing.tabCardCitizenDesc',
    Icon: Users,
    accent: '#0F8B78',
  },
  {
    to: '/simulator?tab=policy',
    titleKey: 'tabs.policyBi',
    descKey: 'landing.tabCardPolicyDesc',
    Icon: Landmark,
    accent: '#4F46E5',
  },
  {
    to: '/simulator?tab=lineage',
    titleKey: 'tabs.lineageMap',
    descKey: 'landing.tabCardLineageDesc',
    Icon: Network,
    accent: '#64748B',
  },
];

const PLATFORM_CARDS = [
  {
    to: '/architecture',
    titleKey: 'nav.architecture',
    descKey: 'landing.platformArchDesc',
    Icon: Boxes,
  },
  {
    to: '/diary',
    titleKey: 'nav.diary',
    descKey: 'landing.platformDiaryDesc',
    Icon: FileText,
  },
  {
    to: '/releases',
    titleKey: 'nav.releases',
    descKey: 'landing.platformReleasesDesc',
    Icon: Tag,
  },
  {
    to: '/feedback',
    titleKey: 'nav.feedback',
    descKey: 'landing.platformFeedbackDesc',
    Icon: MessageSquare,
  },
];

export function LandingPage() {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language as SupportedLang) || 'en';
  const vol2025 = formatChfBn(223.7, lang, 1);
  const vol2035 = formatChfBn(305.5, lang, 1);

  return (
    <div className="max-w-[1380px] w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
      {/* Institutional Hero */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-2xs">
        <div className="max-w-3xl space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-50 text-[#D52B1E] border border-red-200">
              {t('landing.eyebrow')}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-[#111111] border border-slate-200">
              <Scale className="w-3.5 h-3.5 text-[#575B5F]" />
              <span>{t('landing.badgeMit')}</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-[#111111] border border-slate-200">
              <Scale className="w-3.5 h-3.5 text-[#575B5F]" />
              <span>{t('landing.badgeCcBy')}</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#111111] leading-tight">
            {t('landing.heroTitle')}
          </h1>

          <p className="text-sm sm:text-base text-[#575B5F] leading-relaxed">
            {t('landing.heroLead')}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              to="/simulator"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D52B1E] hover:bg-[#B82218] text-white text-sm font-semibold transition-colors shadow-xs"
            >
              <span>{t('landing.ctaSimulator')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/guide"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-[#111111] text-sm font-semibold transition-colors"
            >
              <BookOpen className="w-4 h-4 text-[#575B5F]" />
              <span>{t('landing.ctaGuide')}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Baseline Callout Banner */}
      <section
        aria-labelledby="baseline-callout-heading"
        className="rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5"
      >
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#D52B1E]">
            {t('landing.baselineEyebrow')}
          </p>
          <h2 id="baseline-callout-heading" className="text-lg sm:text-xl font-bold text-[#111111]">
            {t('landing.baselineTitle', { vol2025, vol2035 })}
          </h2>
          <p className="text-xs sm:text-sm text-[#575B5F] leading-relaxed">
            {t('landing.baselineDesc')}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 shrink-0">
          <div className="rounded-lg border border-slate-200 bg-white px-4 py-3">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#575B5F]">
              {t('landing.baselineYearStart')}
            </div>
            <div className="text-lg sm:text-xl font-bold text-[#111111] tabular-nums mt-0.5">
              {vol2025}
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white px-4 py-3">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#575B5F]">
              {t('landing.baselineYearEnd')}
            </div>
            <div className="text-lg sm:text-xl font-bold text-[#D52B1E] tabular-nums mt-0.5">
              {vol2035}
            </div>
          </div>
        </div>
      </section>

      {/* Simulator Workspace Cards (Tabs 1-5) */}
      <section aria-labelledby="workspace-cards-heading" className="space-y-4">
        <div className="space-y-1">
          <h2 id="workspace-cards-heading" className="text-lg sm:text-xl font-bold text-[#111111]">
            {t('landing.workspaceHeading')}
          </h2>
          <p className="text-xs sm:text-sm text-[#575B5F]">
            {t('landing.workspaceSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {TAB_CARDS.map(({ to, titleKey, descKey, Icon, accent }) => (
            <Link
              key={to}
              to={to}
              className="group rounded-xl border border-slate-200 bg-white p-5 hover:border-[#D52B1E] hover:shadow-sm transition-all flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center bg-slate-50 border border-slate-200"
                  aria-hidden="true"
                >
                  <Icon className="w-4 h-4" style={{ color: accent }} />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-[#111111] group-hover:text-[#D52B1E] transition-colors">
                  {t(titleKey)}
                </h3>
                <p className="text-xs sm:text-sm text-[#575B5F] leading-relaxed">
                  {t(descKey)}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#D52B1E]">
                <span>{t('landing.openTab')}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Diary, Releases & Feedback Cards */}
      <section aria-labelledby="platform-cards-heading" className="space-y-4">
        <div className="space-y-1">
          <h2 id="platform-cards-heading" className="text-lg sm:text-xl font-bold text-[#111111]">
            {t('landing.platformHeading')}
          </h2>
          <p className="text-xs sm:text-sm text-[#575B5F]">
            {t('landing.platformSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PLATFORM_CARDS.map(({ to, titleKey, descKey, Icon }) => (
            <Link
              key={to}
              to={to}
              className="group rounded-xl border border-slate-200 bg-slate-50/70 p-5 hover:bg-white hover:border-[#D52B1E] transition-all flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <Icon className="w-5 h-5 text-[#D52B1E]" aria-hidden="true" />
                <h3 className="text-sm sm:text-base font-bold text-[#111111] group-hover:text-[#D52B1E] transition-colors">
                  {t(titleKey)}
                </h3>
                <p className="text-xs sm:text-sm text-[#575B5F] leading-relaxed">
                  {t(descKey)}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#111111] group-hover:text-[#D52B1E]">
                <span>{t('landing.exploreSection')}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
