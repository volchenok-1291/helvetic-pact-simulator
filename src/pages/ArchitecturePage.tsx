import { useState } from 'react';
import { ArrowRight, Boxes, Cpu, Database, Download, FileCode2, GitBranch, Layers } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { MermaidDiagram } from '../components/architecture/MermaidDiagram';
import {
  ARCHITECTURE_DIAGRAMS,
  ARCHITECTURE_MANIFEST_JSON,
  FUNCTIONAL_PILLARS,
  MAINTAINER_RECIPES,
  REPO_MAP,
  TECH_STACK_ITEMS,
} from '../data/architectureDocs';
import { Link } from '../router/Router';

export function ArchitecturePage() {
  const { t } = useTranslation();
  const [selectedDiagramId, setSelectedDiagramId] = useState<string>(ARCHITECTURE_DIAGRAMS[0].id);

  const activeDiagram =
    ARCHITECTURE_DIAGRAMS.find((d) => d.id === selectedDiagramId) ?? ARCHITECTURE_DIAGRAMS[0];

  const handleDownloadManifest = () => {
    const blob = new Blob([ARCHITECTURE_MANIFEST_JSON], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'architecture.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
      {/* Header */}
      <header className="space-y-4 border-b border-slate-200 pb-6">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-50 text-[#D52B1E] border border-red-200">
          <Boxes className="w-3.5 h-3.5" />
          <span>{t('architecture.badge')}</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#111111]">
              {t('architecture.title')}
            </h1>
            <p className="text-sm sm:text-base text-[#575B5F] leading-relaxed">
              {t('architecture.subtitle')}
            </p>
          </div>

          <button
            type="button"
            onClick={handleDownloadManifest}
            className="self-start md:self-auto inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-[#111111] hover:border-[#D52B1E] hover:text-[#D52B1E] transition-colors shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t('architecture.downloadManifest')}</span>
          </button>
        </div>

        <nav aria-label={t('architecture.jumpNavAria')} className="flex flex-wrap gap-2 pt-1">
          <a
            href="#diagrams"
            className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-[#111111] hover:bg-red-50 hover:text-[#D52B1E] transition-colors"
          >
            {t('architecture.navDiagrams')}
          </a>
          <a
            href="#tech-stack"
            className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-[#111111] hover:bg-red-50 hover:text-[#D52B1E] transition-colors"
          >
            {t('architecture.navTechStack')}
          </a>
          <a
            href="#functional-spec"
            className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-[#111111] hover:bg-red-50 hover:text-[#D52B1E] transition-colors"
          >
            {t('architecture.navFunctionalSpec')}
          </a>
          <a
            href="#maintainer-blueprint"
            className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-[#111111] hover:bg-red-50 hover:text-[#D52B1E] transition-colors"
          >
            {t('architecture.navBlueprint')}
          </a>
        </nav>
      </header>

      {/* 1. Interactive Architecture Diagrams */}
      <section id="diagrams" className="space-y-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#D52B1E]" />
            <h2 className="text-lg sm:text-xl font-bold text-[#111111]">
              {t('architecture.diagramsHeading')}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#575B5F]">
            {t('architecture.diagramsSubtitle')}
          </p>
        </div>

        <div
          role="group"
          aria-label={t('architecture.diagramSelectorAria')}
          className="flex flex-wrap gap-2"
        >
          {ARCHITECTURE_DIAGRAMS.map((diag, idx) => {
            const active = diag.id === activeDiagram.id;
            return (
              <button
                key={diag.id}
                type="button"
                onClick={() => setSelectedDiagramId(diag.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  active
                    ? 'border-[#D52B1E] bg-[#D52B1E] text-white'
                    : 'border-slate-200 bg-white text-[#575B5F] hover:text-[#111111] hover:border-slate-300'
                }`}
              >
                {`${idx + 1}. ${t(diag.titleKey)}`}
              </button>
            );
          })}
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-bold text-[#111111]">{t(activeDiagram.titleKey)}</h3>
              <p className="text-xs text-[#575B5F] mt-0.5">{t(activeDiagram.summaryKey)}</p>
            </div>
            <span className="self-start sm:self-auto px-2 py-1 rounded bg-slate-100 text-[11px] font-mono text-[#575B5F] shrink-0">
              {activeDiagram.filePath}
            </span>
          </div>

          <MermaidDiagram
            id={activeDiagram.id}
            code={activeDiagram.source}
            ariaLabel={t(activeDiagram.titleKey)}
          />
        </div>
      </section>

      {/* 2. Tech Stack Matrix */}
      <section id="tech-stack" className="space-y-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-[#D52B1E]" />
            <h2 className="text-lg sm:text-xl font-bold text-[#111111]">
              {t('architecture.techStackHeading')}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#575B5F]">
            {t('architecture.techStackSubtitle')}
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[#575B5F]">
                <th className="py-2.5 px-3 font-semibold">{t('architecture.colLayer')}</th>
                <th className="py-2.5 px-3 font-semibold">{t('architecture.colTech')}</th>
                <th className="py-2.5 px-3 font-semibold">{t('architecture.colVersion')}</th>
                <th className="py-2.5 px-3 font-semibold">{t('architecture.colRole')}</th>
                <th className="py-2.5 px-3 font-semibold">{t('architecture.colRationale')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {TECH_STACK_ITEMS.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/70">
                  <td className="py-2.5 px-3 font-semibold text-[#111111] whitespace-nowrap">
                    {t(item.layerKey)}
                  </td>
                  <td className="py-2.5 px-3 font-medium text-[#111111]">{item.name}</td>
                  <td className="py-2.5 px-3 font-mono text-[11px] text-[#575B5F] whitespace-nowrap">
                    {item.version}
                  </td>
                  <td className="py-2.5 px-3 text-[#575B5F]">{t(item.roleKey)}</td>
                  <td className="py-2.5 px-3 text-[#575B5F]">{t(item.rationaleKey)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. Technical-Functional Specification */}
      <section id="functional-spec" className="space-y-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Database className="w-4 h-4 text-[#D52B1E]" />
            <h2 className="text-lg sm:text-xl font-bold text-[#111111]">
              {t('architecture.specHeading')}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#575B5F]">
            {t('architecture.specSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FUNCTIONAL_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              className="rounded-xl border border-slate-200 bg-white p-5 space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <h3 className="text-sm sm:text-base font-bold text-[#111111]">
                  {t(pillar.titleKey)}
                </h3>
                <p className="text-xs sm:text-sm text-[#575B5F] leading-relaxed">
                  {t(pillar.bodyKey)}
                </p>
                <div className="rounded-lg bg-slate-50 border border-slate-200 px-3 py-2 text-xs text-[#111111]">
                  <span className="font-semibold text-[#D52B1E]">{t('architecture.invariantLabel')}: </span>
                  <span>{t(pillar.invariantKey)}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {pillar.files.map((file) => (
                  <span
                    key={file}
                    className="px-2 py-0.5 rounded bg-slate-100 text-[11px] font-mono text-[#575B5F]"
                  >
                    {file}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Build / Fork Your Own Maintainer Blueprint */}
      <section id="maintainer-blueprint" className="space-y-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-[#D52B1E]" />
            <h2 className="text-lg sm:text-xl font-bold text-[#111111]">
              {t('architecture.blueprintHeading')}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#575B5F]">
            {t('architecture.blueprintSubtitle')}
          </p>
        </div>

        {/* Repository Map */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
          <div className="flex items-center gap-2">
            <FileCode2 className="w-4 h-4 text-[#111111]" />
            <h3 className="text-sm sm:text-base font-bold text-[#111111]">
              {t('architecture.repoMapTitle')}
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {REPO_MAP.map((entry) => (
              <div
                key={entry.path}
                className="rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 space-y-0.5"
              >
                <div className="text-xs font-mono font-bold text-[#D52B1E]">{entry.path}</div>
                <div className="text-xs text-[#575B5F]">{t(entry.purposeKey)}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Extension Recipes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MAINTAINER_RECIPES.map((recipe) => (
            <div
              key={recipe.id}
              className="rounded-xl border border-slate-200 bg-white p-5 space-y-2.5"
            >
              <h3 className="text-sm font-bold text-[#111111]">{t(recipe.titleKey)}</h3>
              <p className="text-xs text-[#575B5F] leading-relaxed">{t(recipe.stepsKey)}</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {recipe.targetFiles.map((f) => (
                  <span
                    key={f}
                    className="px-2 py-0.5 rounded bg-slate-100 text-[11px] font-mono text-[#575B5F]"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* QA & Quick Links */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-[#111111]">{t('architecture.qaHeading')}</h3>
            <p className="text-xs text-[#575B5F]">{t('architecture.qaBody')}</p>
            <code className="inline-block mt-1 px-2 py-1 rounded bg-white border border-slate-200 text-[11px] font-mono text-[#111111]">
              npm run typecheck &amp;&amp; npm run test &amp;&amp; npm run test:i18n &amp;&amp; npm run build &amp;&amp; npm run test:static
            </code>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <Link
              to="/simulator"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#D52B1E] text-white text-xs font-semibold hover:bg-[#B82218] transition-colors"
            >
              <span>{t('architecture.openSimulatorCta')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/simulator?tab=lineage"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-[#111111] hover:border-[#D52B1E] hover:text-[#D52B1E] transition-colors"
            >
              <span>{t('architecture.openLineageCta')}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
