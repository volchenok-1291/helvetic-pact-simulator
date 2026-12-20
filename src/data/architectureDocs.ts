import systemDeploymentMmd from '../../docs/diagrams/01-system-deployment.mmd?raw';
import simulationEngineMmd from '../../docs/diagrams/02-simulation-engine-dataflow.mmd?raw';
import frontendStateMmd from '../../docs/diagrams/03-frontend-state-i18n.mmd?raw';
import dataLineageBiMmd from '../../docs/diagrams/04-data-lineage-bi-pipeline.mmd?raw';
import neonDatabaseErdMmd from '../../docs/diagrams/05-neon-database-erd.mmd?raw';
import architectureManifest from '../../docs/architecture.json';

export interface ArchitectureDiagramDoc {
  id: string;
  filePath: string;
  diagramType: 'flowchart' | 'erDiagram';
  titleKey: string;
  summaryKey: string;
  source: string;
}

export interface TechStackRow {
  id: string;
  layerKey: string;
  name: string;
  version: string;
  roleKey: string;
  rationaleKey: string;
}

export interface FunctionalPillarDoc {
  id: string;
  titleKey: string;
  bodyKey: string;
  files: string[];
  invariantKey: string;
}

export interface MaintainerRecipeDoc {
  id: string;
  titleKey: string;
  stepsKey: string;
  targetFiles: string[];
}

export interface RepoMapItem {
  path: string;
  purposeKey: string;
}

export const ARCHITECTURE_MANIFEST_JSON = JSON.stringify(architectureManifest, null, 2);

export const ARCHITECTURE_DIAGRAMS: ArchitectureDiagramDoc[] = [
  {
    id: '01-system-deployment',
    filePath: 'docs/diagrams/01-system-deployment.mmd',
    diagramType: 'flowchart',
    titleKey: 'architecture.diag1Title',
    summaryKey: 'architecture.diag1Summary',
    source: systemDeploymentMmd,
  },
  {
    id: '02-simulation-engine-dataflow',
    filePath: 'docs/diagrams/02-simulation-engine-dataflow.mmd',
    diagramType: 'flowchart',
    titleKey: 'architecture.diag2Title',
    summaryKey: 'architecture.diag2Summary',
    source: simulationEngineMmd,
  },
  {
    id: '03-frontend-state-i18n',
    filePath: 'docs/diagrams/03-frontend-state-i18n.mmd',
    diagramType: 'flowchart',
    titleKey: 'architecture.diag3Title',
    summaryKey: 'architecture.diag3Summary',
    source: frontendStateMmd,
  },
  {
    id: '04-data-lineage-bi-pipeline',
    filePath: 'docs/diagrams/04-data-lineage-bi-pipeline.mmd',
    diagramType: 'flowchart',
    titleKey: 'architecture.diag4Title',
    summaryKey: 'architecture.diag4Summary',
    source: dataLineageBiMmd,
  },
  {
    id: '05-neon-database-erd',
    filePath: 'docs/diagrams/05-neon-database-erd.mmd',
    diagramType: 'erDiagram',
    titleKey: 'architecture.diag5Title',
    summaryKey: 'architecture.diag5Summary',
    source: neonDatabaseErdMmd,
  },
];

export const TECH_STACK_ITEMS: TechStackRow[] = [
  {
    id: 'react-ts',
    layerKey: 'architecture.stackLayerUi',
    name: 'React 19 + TypeScript 5.7',
    version: '19.0 / 5.7',
    roleKey: 'architecture.stackReactRole',
    rationaleKey: 'architecture.stackReactRationale',
  },
  {
    id: 'vite-tailwind',
    layerKey: 'architecture.stackLayerBuild',
    name: 'Vite 6 + Tailwind CSS 4',
    version: '6.x / 4.0',
    roleKey: 'architecture.stackViteRole',
    rationaleKey: 'architecture.stackViteRationale',
  },
  {
    id: 'echarts',
    layerKey: 'architecture.stackLayerCharts',
    name: 'Apache ECharts (echarts/core)',
    version: '6.0.0',
    roleKey: 'architecture.stackEchartsRole',
    rationaleKey: 'architecture.stackEchartsRationale',
  },
  {
    id: 'mermaid',
    layerKey: 'architecture.stackLayerDiagrams',
    name: 'Mermaid (Lazy Chunk)',
    version: '13.0.0',
    roleKey: 'architecture.stackMermaidRole',
    rationaleKey: 'architecture.stackMermaidRationale',
  },
  {
    id: 'zod-lz',
    layerKey: 'architecture.stackLayerState',
    name: 'Zod + LZ-String',
    version: '3.24 / 1.5',
    roleKey: 'architecture.stackCodecRole',
    rationaleKey: 'architecture.stackCodecRationale',
  },
  {
    id: 'i18next',
    layerKey: 'architecture.stackLayerI18n',
    name: 'i18next + Intl.NumberFormat',
    version: '24.2 / 15.4',
    roleKey: 'architecture.stackI18nRole',
    rationaleKey: 'architecture.stackI18nRationale',
  },
  {
    id: 'duckdb',
    layerKey: 'architecture.stackLayerWorkerBi',
    name: 'DuckDB-WASM (Web Worker)',
    version: '1.29.0',
    roleKey: 'architecture.stackDuckdbRole',
    rationaleKey: 'architecture.stackDuckdbRationale',
  },
  {
    id: 'cf-neon',
    layerKey: 'architecture.stackLayerInfra',
    name: 'Cloudflare Workers Builds + Neon PostgreSQL',
    version: 'wrangler / pg 8.14',
    roleKey: 'architecture.stackInfraRole',
    rationaleKey: 'architecture.stackInfraRationale',
  },
];

export const FUNCTIONAL_PILLARS: FunctionalPillarDoc[] = [
  {
    id: 'sankey-conservation',
    titleKey: 'architecture.spec1Title',
    bodyKey: 'architecture.spec1Body',
    files: ['src/engine/sankeyModel.ts', 'src/engine/conservation.ts'],
    invariantKey: 'architecture.spec1Invariant',
  },
  {
    id: 'policy-guardrails',
    titleKey: 'architecture.spec2Title',
    bodyKey: 'architecture.spec2Body',
    files: ['src/engine/policyEvents.ts', 'src/data/presets.ts'],
    invariantKey: 'architecture.spec2Invariant',
  },
  {
    id: 'companion-models',
    titleKey: 'architecture.spec3Title',
    bodyKey: 'architecture.spec3Body',
    files: ['src/engine/stressTest.ts', 'src/engine/bvgCalculator.ts', 'src/engine/careSafetyModel.ts'],
    invariantKey: 'architecture.spec3Invariant',
  },
  {
    id: 'stateless-bi',
    titleKey: 'architecture.spec4Title',
    bodyKey: 'architecture.spec4Body',
    files: ['src/engine/scenarioCodec.ts', 'src/workers/duckdb.worker.ts', 'db/bi_views.sql'],
    invariantKey: 'architecture.spec4Invariant',
  },
];

export const REPO_MAP: RepoMapItem[] = [
  { path: 'src/engine/', purposeKey: 'architecture.repoEngine' },
  { path: 'src/data/', purposeKey: 'architecture.repoData' },
  { path: 'src/state/', purposeKey: 'architecture.repoState' },
  { path: 'src/components/', purposeKey: 'architecture.repoComponents' },
  { path: 'src/workers/', purposeKey: 'architecture.repoWorkers' },
  { path: 'worker/ & functions/', purposeKey: 'architecture.repoWorkerEdge' },
  { path: 'db/', purposeKey: 'architecture.repoDb' },
  { path: 'docs/ & scripts/', purposeKey: 'architecture.repoDocsScripts' },
];

export const MAINTAINER_RECIPES: MaintainerRecipeDoc[] = [
  {
    id: 'add-lever',
    titleKey: 'architecture.recipe1Title',
    stepsKey: 'architecture.recipe1Steps',
    targetFiles: ['src/engine/types.ts', 'src/engine/scenarioCodec.ts', 'src/engine/policyEvents.ts'],
  },
  {
    id: 'add-preset',
    titleKey: 'architecture.recipe2Title',
    stepsKey: 'architecture.recipe2Steps',
    targetFiles: ['src/data/presets.ts', 'src/i18n/locales/*.json'],
  },
  {
    id: 'add-source',
    titleKey: 'architecture.recipe3Title',
    stepsKey: 'architecture.recipe3Steps',
    targetFiles: ['src/data/sources.ts', 'db/seed.sql', 'db/sync-neon.mjs'],
  },
  {
    id: 'edit-diagrams',
    titleKey: 'architecture.recipe4Title',
    stepsKey: 'architecture.recipe4Steps',
    targetFiles: ['docs/diagrams/*.mmd', 'docs/architecture.json', 'scripts/audit-static.mjs'],
  },
];
