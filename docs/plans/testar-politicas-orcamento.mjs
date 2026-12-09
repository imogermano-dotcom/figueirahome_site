// Real local SQL budget and mocked model response. No live database or API.
import { PGlite } from '../../.tmp-translation-validation/node_modules/@electric-sql/pglite/dist/index.js';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import ts from 'typescript';

const require = createRequire(import.meta.url);
const { extractLegalSource } = require('./extrair-politicas.cjs');
const compile = (s) => ts.transpileModule(s, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const url = (s) => `data:text/javascript;base64,${Buffer.from(s).toString('base64')}`;
const cost = url(compile(await readFile('src/lib/translation-cost.ts', 'utf8')));
const contract = url(compile(await readFile('src/lib/translation-contract.ts', 'utf8')));
const budget = url(compile(await readFile('src/lib/translation-budget.ts', 'utf8')).replace('./translation-cost', cost));
const batches = url(compile(await readFile('src/lib/translation-batches.ts', 'utf8')).replace('./translation-contract', contract));
const provider = url(compile(await readFile('src/lib/translation-provider.ts', 'utf8')).replace('import "server-only";', '').replace('./translation-budget', budget).replace('./translation-contract', contract));
const generator = compile(await readFile('src/lib/translation-legal-generator.ts', 'utf8')).replace('import "server-only";', '').replace('./translation-batches', batches).replace('./translation-contract', contract).replace('./translation-provider', provider);
const { generateLegalTranslation } = await import(url(generator));

const db = new PGlite();
const originalFetch = globalThis.fetch;
try {
  await db.exec('create role anon; create role authenticated; create role service_role bypassrls;');
  await db.exec(await readFile('supabase/migrations/20261101120000_translation_foundation.sql', 'utf8'));
  await db.exec("insert into public.translation_budgets values ('test','2000-01-01',2000000)");
  const client = { async rpc(name, params) {
    if (name === 'reserve_translation_budget') return { data: (await db.query('select public.reserve_translation_budget($1,$2,$3) as result', [params.p_scope, params.p_period, params.p_amount])).rows[0].result, error: null };
    if (name === 'settle_translation_budget') return { data: (await db.query('select public.settle_translation_budget($1,$2) as result', [params.p_id, params.p_actual])).rows[0].result, error: null };
    throw new Error('Unexpected RPC');
  } };
  let calls = 0;
  globalThis.fetch = async (_url, options) => {
    calls++;
    const body = JSON.parse(options.body);
    assert.ok(body.messages[0].content.includes('PARAR'));
    const segmentJson = body.messages[0].content.slice(body.messages[0].content.indexOf('[{'));
    const segments = JSON.parse(segmentJson);
    return Response.json({ stop_reason: 'end_turn', usage: { input_tokens: 100, output_tokens: 100 }, content: [{ type: 'text', text: JSON.stringify(segments) }] });
  };
  const source = extractLegalSource('privacy');
  const result = await generateLegalTranslation(client, 'test', 'en', 'v1', source, 'fake-test-only');
  assert.equal(result.kind, 'complete');
  assert.ok(calls > 1);
  const settled = (await db.query("select count(*)::int as n from public.translation_reservations where state='settled'")).rows[0].n;
  assert.equal(settled, calls);
  await db.exec("update public.translation_budgets set limit_microusd=1 where scope='test'");
  const before = calls;
  assert.deepEqual(await generateLegalTranslation(client, 'test', 'fr', 'v1', source, 'fake-test-only'), { kind: 'budget_unavailable' });
  assert.equal(calls, before);
  console.log(`Política: ${calls} lotes simulados, reservas liquidadas e bloqueio por orçamento verificados.`);
} finally { globalThis.fetch = originalFetch; await db.close(); }
