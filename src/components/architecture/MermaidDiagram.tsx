import { useEffect, useId, useState } from 'react';
import { Check, Code2, Copy, Download } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface MermaidDiagramProps {
  id: string;
  code: string;
  ariaLabel: string;
}

let mermaidInitialized = false;

function injectWhiteSvgBackground(svgMarkup: string): string {
  const parser = new DOMParser();
  const doc = parser.parseFromString(svgMarkup, 'image/svg+xml');
  const svgEl = doc.querySelector('svg');
  if (!svgEl) return svgMarkup;

  const rect = doc.createElementNS('http://www.w3.org/2000/svg', 'rect');
  rect.setAttribute('width', '100%');
  rect.setAttribute('height', '100%');
  rect.setAttribute('fill', '#FFFFFF');
  svgEl.insertBefore(rect, svgEl.firstChild);
  return new XMLSerializer().serializeToString(svgEl);
}

export function MermaidDiagram({ id, code, ariaLabel }: MermaidDiagramProps) {
  const { t } = useTranslation();
  const reactId = useId();
  const safeId = `mmd-${id}-${reactId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  const [svg, setSvg] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [renderError, setRenderError] = useState<string | null>(null);
  const [showSource, setShowSource] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setRenderError(null);

    async function renderDiagram() {
      try {
        const { default: mermaid } = await import('mermaid');
        if (!mermaidInitialized) {
          mermaid.initialize({
            startOnLoad: false,
            securityLevel: 'strict',
            theme: 'base',
            fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
            themeVariables: {
              primaryColor: '#FFFFFF',
              primaryBorderColor: '#CBD5E1',
              primaryTextColor: '#111111',
              secondaryColor: '#F8FAFC',
              secondaryBorderColor: '#94A3B8',
              secondaryTextColor: '#111111',
              tertiaryColor: '#FEF2F2',
              tertiaryBorderColor: '#D52B1E',
              tertiaryTextColor: '#111111',
              lineColor: '#575B5F',
              textColor: '#111111',
              mainBkg: '#FFFFFF',
              nodeBorder: '#CBD5E1',
              clusterBkg: '#F8FAFC',
              clusterBorder: '#CBD5E1',
              edgeLabelBackground: '#FFFFFF',
            },
          });
          mermaidInitialized = true;
        }

        const result = await mermaid.render(safeId, code);
        if (!cancelled) {
          setSvg(result.svg);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setRenderError(err instanceof Error ? err.message : 'Mermaid render error');
          setLoading(false);
        }
      }
    }

    renderDiagram();

    return () => {
      cancelled = true;
    };
  }, [code, safeId]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleDownloadSvg = () => {
    if (!svg) return;
    const withBg = injectWhiteSvgBackground(svg);
    const blob = new Blob([withBg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${id}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => setShowSource((prev) => !prev)}
          aria-expanded={showSource}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-slate-200 bg-white text-xs font-semibold text-[#111111] hover:border-slate-300 hover:bg-slate-50 transition-colors"
        >
          <Code2 className="w-3.5 h-3.5 text-[#575B5F]" />
          <span>{showSource ? t('architecture.hideSource') : t('architecture.viewSource')}</span>
        </button>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-slate-200 bg-white text-xs font-semibold text-[#111111] hover:border-slate-300 hover:bg-slate-50 transition-colors"
        >
          {copied ? (
            <Check className="w-3.5 h-3.5 text-[#0F8B78]" />
          ) : (
            <Copy className="w-3.5 h-3.5 text-[#575B5F]" />
          )}
          <span>{copied ? t('architecture.copiedSource') : t('architecture.copyMermaid')}</span>
        </button>

        <button
          type="button"
          onClick={handleDownloadSvg}
          disabled={!svg || Boolean(renderError)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-slate-200 bg-white text-xs font-semibold text-[#111111] hover:border-[#D52B1E] hover:text-[#D52B1E] disabled:opacity-40 disabled:pointer-events-none transition-colors"
        >
          <Download className="w-3.5 h-3.5" />
          <span>{t('architecture.downloadSvg')}</span>
        </button>
      </div>

      {loading && (
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-8 text-center text-xs text-[#575B5F]">
          {t('architecture.loadingDiagram')}
        </div>
      )}

      {!loading && renderError && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 space-y-2">
          <p className="text-xs font-semibold text-amber-900">{t('architecture.renderFallback')}</p>
          <pre className="text-[11px] font-mono text-[#111111] bg-white border border-amber-200 rounded p-3 overflow-x-auto">
            <code>{code}</code>
          </pre>
        </div>
      )}

      {!loading && !renderError && svg && (
        <div
          role="img"
          aria-label={ariaLabel}
          className="rounded-lg border border-slate-200 bg-white p-4 overflow-x-auto [&_svg]:max-w-full [&_svg]:h-auto [&_svg]:mx-auto"
          // Strict-mode sanitized SVG generated by Mermaid from local Git-tracked .mmd assets
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      )}

      {showSource && (
        <pre className="rounded-lg border border-slate-200 bg-slate-950 text-slate-100 p-4 text-[11px] font-mono overflow-x-auto leading-relaxed">
          <code>{code}</code>
        </pre>
      )}
    </div>
  );
}
