// One-time local test budget, separate from all live services. Never reset it.
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { PGlite } from '../../.tmp-translation-validation/node_modules/@electric-sql/pglite/dist/index.js';

const root = '.translation-work/test-budget';
await mkdir('.translation-work', { recursive:true });
await mkdir(root); // fails if any prior ledger or incomplete initialization exists
const db = new PGlite(`${root}/database`);
try {
  await db.exec('create role anon; create role authenticated; create role service_role bypassrls;');
  await db.exec(await readFile('supabase/migrations/20261101120000_translation_foundation.sql', 'utf8'));
  await db.exec("insert into public.translation_budgets(scope,period_start,limit_microusd) values ('test','2000-01-01',1000000)");
} finally { await db.close(); }
await writeFile(`${root}/INITIALIZED`, 'Additional test budget: USD 1, authorized 2026-11-03. Do not reset.\n', {flag:'wx'});
console.log('Local test ledger initialized with a separate 1 USD limit.');
