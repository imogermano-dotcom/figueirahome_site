import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';
const compile = (s) => ts.transpileModule(s, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const url = (s) => `data:text/javascript;base64,${Buffer.from(s).toString('base64')}`;
const costUrl = url(compile(await readFile('src/lib/translation-cost.ts', 'utf8')));
const budgetUrl = url(compile(await readFile('src/lib/translation-budget.ts', 'utf8')).replace('./translation-cost', costUrl));
const contractUrl = url(compile(await readFile('src/lib/translation-contract.ts', 'utf8')));
const providerSource = compile(await readFile('src/lib/translation-provider.ts', 'utf8'))
  .replace('import "server-only";', '').replace('./translation-budget', budgetUrl).replace('./translation-contract', contractUrl);
const { translatePublicSegments } = await import(url(providerSource));
const source = [{ id: 'p1', text: 'Casa perto da praia.' }];
const reservation = '12345678-1234-1234-1234-123456789abc';
const makeClient = (reserveResult = reservation) => {
  const calls = [];
  return { calls, rpc: async (name, params) => { calls.push({ name, params }); return { data: name === 'reserve_translation_budget' ? reserveResult : true, error: null }; } };
};
const withFetch = async (fake, fn) => { const previous = globalThis.fetch; globalThis.fetch = fake; try { await fn(); } finally { globalThis.fetch = previous; } };

test('reserves before a restricted request and reconciles confirmed usage', async () => {
  const client = makeClient();
  await withFetch(async (_url, options) => {
    assert.equal(client.calls.length, 1);
    const body = JSON.parse(options.body);
    assert.equal(body.model, 'claude-haiku-5-5');
    assert.equal(body.max_tokens, 4000);
    assert.equal(body.tools, undefined);
    return new Response(JSON.stringify({ stop_reason: 'end_turn', usage: { input_tokens: 1000, output_tokens: 1000 }, content: [{ type: 'text', text: JSON.stringify([{ id: 'p1', text: 'House near the beach.' }]) }] }));
  }, async () => {
    const result = await translatePublicSegments(client, 'test', 'en', 'property', source, 'local-test-key');
    assert.equal(result.kind, 'translated');
    assert.equal(client.calls[0].params.p_amount, 510000);
    assert.equal(client.calls[1].params.p_actual, 600);
  });
});

test('no budget means no API call; a lost response keeps the reservation', async () => {
  await withFetch(async () => { throw new Error('should not call'); }, async () => {
    const client = makeClient(null);
    assert.deepEqual(await translatePublicSegments(client, 'test', 'en', 'property', source, 'key'), { kind: 'budget_unavailable' });
    assert.equal(client.calls.length, 1);
  });
  await withFetch(async () => { throw new Error('network lost'); }, async () => {
    const client = makeClient();
    await assert.rejects(translatePublicSegments(client, 'test', 'en', 'property', source, 'key'));
    assert.equal(client.calls.length, 1);
  });
});

test('legal batches reserve the larger output allowance before calling', async () => {
  const client = makeClient();
  await withFetch(async (_url, options) => {
    assert.equal(JSON.parse(options.body).max_tokens, 8000);
    assert.equal(client.calls[0].params.p_amount, 520000);
    return Response.json({stop_reason:'end_turn', usage:{input_tokens:100,output_tokens:100}, content:[{type:'text',text:JSON.stringify(source)}]});
  }, async () => assert.equal((await translatePublicSegments(client,'test','fr','legal',source,'key')).kind, 'translated'));
});

test('settles usage even when the model output is invalid or truncated', async () => {
  const client = makeClient();
  await withFetch(async () => new Response(JSON.stringify({ stop_reason: 'max_tokens', usage: { input_tokens: 20, output_tokens: 30 }, content: [{ type: 'text', text: '[]' }] })), async () => {
    await assert.rejects(translatePublicSegments(client, 'test', 'fr', 'property', source, 'key'), /Invalid translation output/);
    assert.equal(client.calls.length, 2);
    assert.equal(client.calls[1].params.p_actual, 17);
  });
});
