import { SourceDrawer } from '../components/layout/SourceDrawer';
import { TabNav } from '../components/layout/TabNav';
import { TopBar } from '../components/layout/TopBar';
import { MoneyFlowsTab } from '../components/tab1/MoneyFlowsTab';
import { TrajectoryTab } from '../components/tab2/TrajectoryTab';
import { CitizenImpactTab } from '../components/tab3/CitizenImpactTab';
import { PolicyExportTab } from '../components/tab4/PolicyExportTab';
import { LineageMapTab } from '../components/tab5/LineageMapTab';
import { useRouter } from '../router/Router';
import { useSimulatorStore, type ActiveTab } from '../state/useSimulatorStore';

interface SimulatorPageProps {
  initialTab?: ActiveTab;
}

export function SimulatorPage({ initialTab }: SimulatorPageProps) {
  const { hash } = useRouter();
  const store = useSimulatorStore({
    syncUrlHash: true,
    initialTab,
    initialHash: hash,
  });

  return (
    <>
      <TopBar
        config={store.config}
        onSelectPreset={store.selectPreset}
        onJumpToBiExport={() => store.setActiveTab('policy')}
        onJumpToSources={() => store.setActiveTab('lineage')}
      />
      <TabNav activeTab={store.activeTab} onChangeTab={store.setActiveTab} />

      <main className="flex-1 max-w-[1380px] w-full mx-auto px-4 sm:px-6 py-3">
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

        {store.activeTab === 'trajectory' && (
          <TrajectoryTab
            trajectory={store.trajectory}
            baselineTrajectory={store.baselineTrajectory}
            stressTest={store.stressTest}
            onInspect={store.inspectSourceById}
          />
        )}

        {store.activeTab === 'citizen' && (
          <CitizenImpactTab
            use2027Thresholds={store.config.advanced.use2027Thresholds}
            policyModules={store.config.policyModules}
            displacedJobs={store.stressTest.displacedJobs}
            onUpdatePolicyModule={store.updatePolicyModule}
            onInspect={store.inspectSourceById}
          />
        )}

        {store.activeTab === 'policy' && (
          <PolicyExportTab
            config={store.config}
            trajectory={store.trajectory}
            displacedJobs={store.stressTest.displacedJobs}
            onUpdateEvent={store.updateEvent}
            onAddCustomEvent={store.addCustomEvent}
            onImportConfig={store.importConfig}
            onInspect={store.inspectSourceById}
          />
        )}

        {store.activeTab === 'lineage' && (
          <LineageMapTab onInspect={store.inspectSourceById} />
        )}
      </main>

      <SourceDrawer
        inspected={store.inspectedSource}
        onClose={() => store.setInspectedSource(null)}
      />
    </>
  );
}
