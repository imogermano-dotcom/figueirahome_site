import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const compile = (source) => ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const url = (source) => `data:text/javascript;base64,${Buffer.from(source).toString('base64')}`;
const cost = url(compile(await readFile('src/lib/translation-cost.ts', 'utf8')));
const budgetSource = compile(await readFile('src/lib/translation-budget.ts', 'utf8')).replace('./translation-cost', cost);
const { translationBudgetPeriod, reserveTranslationBudget, settleTranslationBudget } = await import(url(budgetSource));

test('reserves before spending and preserves UTC monthly budget periods', async () => {
  const calls = [];
  const client = { rpc: async (name, params) => { calls.push({ name, params }); return { data: '12345678-1234-1234-1234-123456789abc', error: null }; } };
  assert.equal(translationBudgetPeriod('test', new Date('2026-11-01Z')), '2000-01-01');
  assert.equal(translationBudgetPeriod('production', new Date('2026-10-31T23:59:59Z')), '2026-10-01');
  assert.ok(await reserveTranslationBudget(client, 'production', 4000, new Date('2026-11-01Z')));
  assert.deepEqual(calls[0], { name: 'reserve_translation_budget', params: { p_scope: 'production', p_period: '2026-11-01', p_amount: 510000 } });
});

test('fails closed on unavailable budget and reconciliation errors', async () => {
  assert.equal(await reserveTranslationBudget({ rpc: async () => ({ data: null, error: null }) }, 'test', 1), null);
  await assert.rejects(reserveTranslationBudget({ rpc: async () => ({ data: null, error: { message: 'private database error' } }) }, 'test', 1), /Could not reserve/);
  await assert.rejects(settleTranslationBudget({ rpc: async () => ({ data: false, error: null }) }, 'id', 1, 1), /Could not settle/);
  const calls = [];
  await settleTranslationBudget({ rpc: async (name, params) => { calls.push(params); return { data: true, error: null }; } }, 'id', 1000, 1000);
  assert.deepEqual(calls[0], { p_id: 'id', p_actual: 600 });
});
