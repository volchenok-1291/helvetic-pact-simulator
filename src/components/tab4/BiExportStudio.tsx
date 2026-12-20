import { useRef, useState } from 'react';
import { Copy, Database, Download, Play, Upload } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { parseScenarioJson } from '../../engine/scenarioCodec';
import type { AnnualFlowResult, ScenarioConfig } from '../../engine/types';
import type { FlowRow } from '../../workers/duckdb.worker';

interface BiExportStudioProps {
  config: ScenarioConfig;
  trajectory: AnnualFlowResult[];
  onImportConfig: (cfg: ScenarioConfig) => void;
}

export function BiExportStudio({
  config,
  trajectory,
  onImportConfig,
}: BiExportStudioProps) {
  const { t } = useTranslation();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const workerRef = useRef<Worker | null>(null);

  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [sqlOpen, setSqlOpen] = useState(false);
  const [sqlQuery, setSqlQuery] = useState(
    'SELECT year, stage, ROUND(SUM(chf_bn), 1) AS total_bn\nFROM v_bi_annual_flows\nGROUP BY year, stage\nORDER BY year, stage;',
  );
  const [sqlResult, setSqlResult] = useState<{
    columns: string[];
    rows: Array<Record<string, unknown>>;
  } | null>(null);
  const [sqlLoading, setSqlLoading] = useState(false);

  const buildFlowRows = (): FlowRow[] => {
    const rows: FlowRow[] = [];
    for (const yr of trajectory) {
      for (const l of yr.links) {
        rows.push({
          scenario_id: config.presetId,
          year: yr.year,
          stage: l.stage,
          source_node: l.source,
          target_node: l.target,
          chf_bn: l.value,
        });
      }
    }
    return rows;
  };

  const getWorker = (): Worker => {
    if (!workerRef.current) {
      workerRef.current = new Worker(
        new URL('../../workers/duckdb.worker.ts', import.meta.url),
        { type: 'module' },
      );
    }
    return workerRef.current;
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `helvetic-pact-${config.presetId}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const parsed = parseScenarioJson(text);
    if (parsed.ok) {
      onImportConfig(parsed.config);
      setStatusMsg('Scenario JSON imported & validated via Zod.');
    } else {
      setStatusMsg(`Import rejected: ${parsed.error}`);
    }
    e.target.value = '';
  };

  const handleDownloadCsv = () => {
    const rows = buildFlowRows();
    const header = 'scenario_id,year,stage,source_node,target_node,chf_bn';
    const csv = [
      header,
      ...rows.map(
        (r) => `${r.scenario_id},${r.year},${r.stage},${r.source_node},${r.target_node},${r.chf_bn}`,
      ),
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `helvetic-pact-flows-${config.presetId}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportParquet = () => {
    setSqlLoading(true);
    setStatusMsg('Initializing DuckDB-WASM worker (Cloudflare-safe bundle)...');
    const worker = getWorker();
    const id = `pq_${Date.now()}`;
    const handler = (ev: MessageEvent) => {
      if (ev.data?.id !== id) return;
      worker.removeEventListener('message', handler);
      setSqlLoading(false);
      if (ev.data.ok && ev.data.parquetBytes) {
        const blob = new Blob([ev.data.parquetBytes], { type: 'application/octet-stream' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `helvetic-pact-flows-${config.presetId}.parquet`;
        a.click();
        URL.revokeObjectURL(url);
        setStatusMsg('Apache Parquet exported via DuckDB-WASM.');
      } else {
        setStatusMsg(`Parquet export error: ${ev.data.error ?? 'Unknown error'}`);
      }
    };
    worker.addEventListener('message', handler);
    worker.postMessage({ type: 'export_parquet', id, rows: buildFlowRows() });
  };

  const handleRunSql = () => {
    setSqlLoading(true);
    const worker = getWorker();
    const id = `sql_${Date.now()}`;
    const handler = (ev: MessageEvent) => {
      if (ev.data?.id !== id) return;
      worker.removeEventListener('message', handler);
      setSqlLoading(false);
      if (ev.data.ok) {
        setSqlResult({ columns: ev.data.columns, rows: ev.data.rows });
        setStatusMsg(`Returned ${ev.data.rows.length} rows.`);
      } else {
        setStatusMsg(`SQL error: ${ev.data.error}`);
      }
    };
    worker.addEventListener('message', handler);
    worker.postMessage({ type: 'run_sql', id, rows: buildFlowRows(), sql: sqlQuery });
  };

  const neonSnippet = `DATABASE_URL="postgres://user:pass@ep-xyz.eu-central-1.aws.neon.tech/neondb?sslmode=require" npm run db:sync`;

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs space-y-4">
      <div>
        <h3 className="text-sm font-bold text-[#111111]">{t('tab4.biTitle')}</h3>
        <p className="text-xs text-[#575B5F]">{t('tab4.biSubtitle')}</p>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={handleDownloadJson}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-200 bg-white text-xs font-semibold hover:bg-slate-50"
        >
          <Download className="w-3.5 h-3.5 text-[#D52B1E]" />
          <span>{t('tab4.exportJson')}</span>
        </button>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-200 bg-white text-xs font-semibold hover:bg-slate-50"
        >
          <Upload className="w-3.5 h-3.5 text-[#575B5F]" />
          <span>{t('tab4.importJson')}</span>
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json"
          onChange={handleImportJson}
          className="hidden"
        />

        <button
          type="button"
          onClick={handleDownloadCsv}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-200 bg-white text-xs font-semibold hover:bg-slate-50"
        >
          <Download className="w-3.5 h-3.5 text-[#0F8B78]" />
          <span>{t('tab4.exportCsv')}</span>
        </button>

        <button
          type="button"
          disabled={sqlLoading}
          onClick={handleExportParquet}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#111111] text-white text-xs font-semibold hover:bg-slate-800 disabled:opacity-50"
        >
          <Download className="w-3.5 h-3.5" />
          <span>{t('tab4.exportParquet')}</span>
        </button>

        <button
          type="button"
          onClick={() => setSqlOpen((o) => !o)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#D52B1E] text-[#D52B1E] text-xs font-semibold hover:bg-red-50"
        >
          <Database className="w-3.5 h-3.5" />
          <span>{t('tab4.openSql')}</span>
        </button>
      </div>

      {statusMsg && (
        <div className="text-xs px-3 py-1.5 rounded bg-slate-100 text-[#111111] font-medium">
          {statusMsg}
        </div>
      )}

      {sqlOpen && (
        <div className="p-3 rounded-lg border border-slate-200 bg-slate-50 space-y-2.5">
          <textarea
            rows={4}
            value={sqlQuery}
            onChange={(e) => setSqlQuery(e.target.value)}
            className="w-full font-mono text-xs p-2.5 rounded border border-slate-300 bg-white"
          />
          <button
            type="button"
            disabled={sqlLoading}
            onClick={handleRunSql}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#D52B1E] text-white text-xs font-semibold disabled:opacity-50"
          >
            <Play className="w-3.5 h-3.5" />
            <span>{t('tab4.runSql')}</span>
          </button>

          {sqlResult && (
            <div className="overflow-x-auto border border-slate-200 rounded bg-white">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-100 border-b border-slate-200">
                  <tr>
                    {sqlResult.columns.map((c) => (
                      <th key={c} className="px-2.5 py-1.5 font-semibold">
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sqlResult.rows.map((row, idx) => (
                    <tr key={idx} className="border-b border-slate-100">
                      {sqlResult.columns.map((c) => (
                        <td key={c} className="px-2.5 py-1 tabular-nums">
                          {String(row[c] ?? '')}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      <div className="p-3 rounded-lg border border-slate-200 bg-slate-50 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold text-[#111111]">{t('tab4.neonGuideTitle')}</span>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(neonSnippet);
              setStatusMsg('Copied Neon sync command.');
            }}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#D52B1E] hover:underline"
          >
            <Copy className="w-3 h-3" />
            <span>Copy</span>
          </button>
        </div>
        <code className="block text-[11px] font-mono bg-white border border-slate-200 rounded p-2 overflow-x-auto text-[#111111]">
          {neonSnippet}
        </code>
        <p className="text-[11px] text-[#575B5F]">
          Connect Metabase, Apache Superset, or Looker Studio directly to PostgreSQL views{' '}
          <code>v_bi_annual_flows</code> and <code>v_bi_kpis</code>.
        </p>
      </div>
    </section>
  );
}
