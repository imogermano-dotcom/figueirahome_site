/* eslint-disable @typescript-eslint/no-require-imports */
// Isolated test ledger. Never connects to, or provisions, the production database.
const fs = require('node:fs');
const path = require('node:path');

async function openLocalTestBudget() {
  const root = path.resolve('.translation-work/test-budget');
  const marker = path.join(root, 'INITIALIZED');
  const database = path.join(root, 'database');
  if (!fs.existsSync(marker) || !fs.existsSync(database)) throw new Error('Local test ledger is not initialized');
  const { PGlite } = await import('../../.tmp-translation-validation/node_modules/@electric-sql/pglite/dist/index.js');
  const db = new PGlite(database);
  const result = await db.query("select limit_microusd::int as amount from public.translation_budgets where scope='test' and period_start='2000-01-01'");
  if (result.rows.length !== 1 || result.rows[0].amount !== 1000000) { await db.close(); throw new Error('Unexpected local test budget'); }
  return {
    client: { rpc: async (name, params) => {
      try {
        if (name === 'reserve_translation_budget' && params.p_scope === 'test' && params.p_period === '2000-01-01') {
          const value = await db.query('select public.reserve_translation_budget($1,$2,$3) as value', [params.p_scope, params.p_period, params.p_amount]);
          return { data:value.rows[0].value, error:null };
        }
        if (name === 'settle_translation_budget') {
          const value = await db.query('select public.settle_translation_budget($1,$2) as value', [params.p_id, params.p_actual]);
          return { data:value.rows[0].value, error:null };
        }
        throw new Error('Unsupported local budget operation');
      } catch { return { data:null, error:{message:'Local budget operation failed'} }; }
    } },
    close: () => db.close(),
  };
}
module.exports = { openLocalTestBudget };
