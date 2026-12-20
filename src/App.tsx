import { Suspense, lazy, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AboutModal } from './components/layout/AboutModal';
import { Footer } from './components/layout/Footer';
import { SiteHeader } from './components/layout/SiteHeader';
import { DiaryArticlePage } from './pages/DiaryArticlePage';
import { DiaryIndexPage } from './pages/DiaryIndexPage';
import { FeedbackPage } from './pages/FeedbackPage';
import { GuidePage } from './pages/GuidePage';
import { LandingPage } from './pages/LandingPage';
import { ReleasesPage } from './pages/ReleasesPage';
import { SimulatorPage } from './pages/SimulatorPage';
import { Link, RouterProvider, useRouter } from './router/Router';

const ArchitecturePage = lazy(() =>
  import('./pages/ArchitecturePage').then((m) => ({ default: m.ArchitecturePage })),
);

function NotFoundView({ pathname }: { pathname: string }) {
  const { t } = useTranslation();
  return (
    <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-12 space-y-4">
      <h1 className="text-2xl font-bold text-[#111111]">{t('notFound.title')}</h1>
      <p className="text-sm text-[#575B5F]">
        {t('notFound.description', { path: pathname })}
      </p>
      <div className="flex flex-wrap gap-3 pt-2">
        <Link
          to="/"
          className="px-4 py-2 rounded-lg bg-[#D52B1E] text-white text-xs font-semibold hover:bg-[#B82218]"
        >
          {t('notFound.backHome')}
        </Link>
        <Link
          to="/simulator"
          className="px-4 py-2 rounded-lg border border-slate-300 bg-white text-[#111111] text-xs font-semibold hover:bg-slate-50"
        >
          {t('nav.simulator')}
        </Link>
      </div>
    </main>
  );
}

function AppShell() {
  const { t } = useTranslation();
  const { route } = useRouter();
  const [aboutOpen, setAboutOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      <SiteHeader />

      {route.name === 'simulator' ? (
        <SimulatorPage initialTab={route.tab} />
      ) : (
        <main className="flex-1">
          {route.name === 'home' && <LandingPage />}
          {route.name === 'guide' && <GuidePage />}
          {route.name === 'architecture' && (
            <Suspense
              fallback={
                <div className="max-w-5xl w-full mx-auto px-4 sm:px-6 py-12 text-xs text-[#575B5F]">
                  {t('architecture.loadingPage')}
                </div>
              }
            >
              <ArchitecturePage />
            </Suspense>
          )}
          {route.name === 'diary-index' && <DiaryIndexPage />}
          {route.name === 'diary-article' && <DiaryArticlePage slug={route.slug} />}
          {route.name === 'releases' && <ReleasesPage />}
          {route.name === 'feedback' && <FeedbackPage />}
          {route.name === 'not-found' && <NotFoundView pathname={route.pathname} />}
        </main>
      )}

      <Footer onOpenAbout={() => setAboutOpen(true)} />

      <AboutModal open={aboutOpen} onClose={() => setAboutOpen(false)} />
    </div>
  );
}

export function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}

export default App;
