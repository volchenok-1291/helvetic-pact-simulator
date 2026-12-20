import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';

const __dirname = dirname(fileURLToPath(import.meta.url));
const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  console.error('Error: DATABASE_URL environment variable is required to sync to Neon PostgreSQL.');
  process.exit(1);
}

const { Client } = pg;
const client = new Client({
  connectionString: databaseUrl,
  ssl: databaseUrl.includes('localhost') ? false : { rejectUnauthorized: false },
});

const files = ['schema.sql', 'seed.sql', 'bi_views.sql'];

async function run() {
  await client.connect();
  try {
    await client.query('BEGIN');
    for (const file of files) {
      const sql = readFileSync(join(__dirname, file), 'utf8');
      console.log(`Applying db/${file}...`);
      await client.query(sql);
    }
    await client.query('COMMIT');
    console.log('Neon PostgreSQL sync completed successfully.');
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Sync failed, rolled back transaction:', error);
    process.exitCode = 1;
  } finally {
    await client.end();
  }
}

run();
