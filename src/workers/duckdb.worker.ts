import * as duckdb from '@duckdb/duckdb-wasm';

let dbInstance: duckdb.AsyncDuckDB | null = null;

async function getDb(): Promise<duckdb.AsyncDuckDB> {
  if (dbInstance) return dbInstance;

  // Cloudflare-Safe: omit COOP/COEP `coi` bundle so standard mvp/eh WASM runs without custom headers
  const allBundles = duckdb.getJsDelivrBundles();
  const safeBundles: duckdb.DuckDBBundles = {
    mvp: allBundles.mvp,
    eh: allBundles.eh,
  };

  const bundle = await duckdb.selectBundle(safeBundles);
  const workerUrl = URL.createObjectURL(
    new Blob([`importScripts("${bundle.mainWorker!}");`], {
      type: 'text/javascript',
    }),
  );

  const worker = new Worker(workerUrl);
  const logger = new duckdb.ConsoleLogger(duckdb.LogLevel.WARNING);
  const db = new duckdb.AsyncDuckDB(logger, worker);
  await db.instantiate(bundle.mainModule, bundle.pthreadWorker);
  URL.revokeObjectURL(workerUrl);
  dbInstance = db;
  return db;
}

export interface FlowRow {
  scenario_id: string;
  year: number;
  stage: string;
  source_node: string;
  target_node: string;
  chf_bn: number;
}

type WorkerRequest =
  | { type: 'export_parquet'; id: string; rows: FlowRow[] }
  | { type: 'run_sql'; id: string; rows: FlowRow[]; sql: string };

self.onmessage = async (event: MessageEvent<WorkerRequest>) => {
  const msg = event.data;
  try {
    const db = await getDb();
    const conn = await db.connect();

    await db.registerFileText('flows.json', JSON.stringify(msg.rows));
    await conn.query(
      'CREATE OR REPLACE TABLE v_bi_annual_flows AS SELECT * FROM read_json_auto(\'flows.json\');',
    );

    if (msg.type === 'export_parquet') {
      await conn.query(
        "COPY v_bi_annual_flows TO 'helvetic_pact_flows.parquet' (FORMAT PARQUET);",
      );
      const buffer = await db.copyFileToBuffer('helvetic_pact_flows.parquet');
      const copy = new Uint8Array(buffer);
      await conn.close();
      self.postMessage(
        { id: msg.id, ok: true, parquetBytes: copy.buffer },
        { transfer: [copy.buffer] },
      );
      return;
    }

    if (msg.type === 'run_sql') {
      const trimmed = msg.sql.trim();
      if (!/^(select|with|pragma|describe|show)\b/i.test(trimmed)) {
        await conn.close();
        self.postMessage({
          id: msg.id,
          ok: false,
          error: 'Read-only SQL Explorer: only SELECT / WITH / DESCRIBE queries are allowed.',
        });
        return;
      }
      const result = await conn.query(trimmed);
      const columns = result.schema.fields.map((f) => f.name);
      const rows = result.toArray().map((r) => {
        const obj: Record<string, unknown> = {};
        for (const col of columns) {
          const v = (r as Record<string, unknown>)[col];
          obj[col] = typeof v === 'bigint' ? Number(v) : v;
        }
        return obj;
      });
      await conn.close();
      self.postMessage({ id: msg.id, ok: true, columns, rows: rows.slice(0, 200) });
    }
  } catch (err) {
    self.postMessage({
      id: msg.id,
      ok: false,
      error: err instanceof Error ? err.message : 'DuckDB-WASM worker error',
    });
  }
};
