const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

test('local test budget persists reservations and cannot be silently initialized twice', async () => {
  const root = process.cwd();
  const parent = path.resolve('.tmp-translation-validation');
  fs.mkdirSync(parent, { recursive:true });
  const tmp = fs.mkdtempSync(path.join(parent, 'local-budget-'));
  fs.mkdirSync(path.join(tmp, 'supabase/migrations'), {recursive:true});
  fs.copyFileSync(path.join(root, 'supabase/migrations/20261101120000_translation_foundation.sql'), path.join(tmp, 'supabase/migrations/20261101120000_translation_foundation.sql'));
  const init = path.join(root, 'docs/plans/inicializar-orcamento-local.mjs');
  assert.equal(spawnSync(process.execPath, [init], {cwd:tmp}).status, 0);
  assert.notEqual(spawnSync(process.execPath, [init], {cwd:tmp}).status, 0);
  process.chdir(tmp);
  try {
    const { openLocalTestBudget } = require(path.join(root, 'docs/plans/orcamento-local.cjs'));
    let local = await openLocalTestBudget();
    const reserve = () => local.client.rpc('reserve_translation_budget', {p_scope:'test',p_period:'2000-01-01',p_amount:510000});
    const first = await reserve();
    assert.ok(first.data);
    assert.equal((await reserve()).data, null);
    await local.close();
    local = await openLocalTestBudget();
    assert.equal((await reserve()).data, null);
    assert.equal((await local.client.rpc('settle_translation_budget', {p_id:first.data,p_actual:1000})).data, true);
    assert.ok((await reserve()).data);
    assert.ok((await local.client.rpc('reserve_translation_budget', {p_scope:'production'})).error);
    await local.close();
  } finally { process.chdir(root); }
});
