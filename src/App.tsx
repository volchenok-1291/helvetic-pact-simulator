import { useTranslation } from 'react-i18next';
import { AboutModal } from './components/layout/AboutModal';
import { Footer } from './components/layout/Footer';
import { SourceDrawer } from './components/layout/SourceDrawer';
import { TabNav } from './components/layout/TabNav';
import { TopBar } from './components/layout/TopBar';
import { MoneyFlowsTab } from './components/tab1/MoneyFlowsTab';
import { useSimulatorStore } from './state/useSimulatorStore';

export function App() {
  const { t } = useTranslation();
  const store = useSimulatorStore();

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      <TopBar
        config={store.config}
        onSelectPreset={store.selectPreset}
        onJumpToBiExport={() => store.setActiveTab('policy')}
        onJumpToSources={() => store.setActiveTab('lineage')}
      />
      <TabNav activeTab={store.activeTab} onChangeTab={store.setActiveTab} />

      <main className="flex-1 max-w-[1380px] w-full mx-auto px-4 sm:px-6 py-5">
        {store.activeTab === 'flows' && (
          <MoneyFlowsTab
            current={store.selectedYearData}
            baseline={store.baselineYearData}
            levers={store.config.levers}
            advanced={store.config.advanced}
            onChangeYear={store.setSelectedYear}
            onUpdateLever={store.updateLever}
            onUpdateAdvanced={store.updateAdvanced}
            onInspect={store.inspectSourceById}
          />
        )}

        {store.activeTab !== 'flows' && (
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 text-center text-sm text-[#575B5F]">
            {t(`tabs.${store.activeTab === 'trajectory' ? 'trajectory' : store.activeTab === 'citizen' ? 'citizenLab' : store.activeTab === 'policy' ? 'policyBi' : 'lineageMap'}`)}
          </div>
        )}
      </main>

      <Footer onOpenAbout={() => store.setAboutOpen(true)} />

      <SourceDrawer
        inspected={store.inspectedSource}
        onClose={() => store.setInspectedSource(null)}
      />

      <AboutModal
        open={store.aboutOpen}
        onClose={() => store.setAboutOpen(false)}
      />
    </div>
  );
}

export default App;
