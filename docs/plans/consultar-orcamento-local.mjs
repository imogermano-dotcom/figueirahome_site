// Read-only totals; run only when no translation process is using the ledger.
import { PGlite } from '../../.tmp-translation-validation/node_modules/@electric-sql/pglite/dist/index.js';
import { existsSync } from 'node:fs';
const dir = '.translation-work/test-budget';
if (!existsSync(`${dir}/INITIALIZED`) || !existsSync(`${dir}/database`)) throw new Error('Local ledger missing');
const db = new PGlite(`${dir}/database`);
try {
  const result = await db.query("select state, count(*)::int as calls, sum(reserved_microusd)::bigint as reserved, sum(actual_microusd)::bigint as actual from public.translation_reservations where scope='test' and period_start='2000-01-01' group by state order by state");
  console.log(JSON.stringify(result.rows, (_key, value) => typeof value === 'bigint' ? value.toString() : value, 2));
} finally { await db.close(); }
