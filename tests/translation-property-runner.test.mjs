import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';
const compile = (s) => ts.transpileModule(s, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const url = (s) => `data:text/javascript;base64,${Buffer.from(s).toString('base64')}`;
const contractUrl = url(compile(await readFile('src/lib/translation-contract.ts', 'utf8')));
const propertyUrl = url(compile(await readFile('src/lib/translation-property.ts', 'utf8')).replace('./translation-contract', contractUrl));
const runnerSource = compile(await readFile('src/lib/translation-property-runner.ts', 'utf8')).replace('./translation-contract', contractUrl).replace('./translation-property', propertyUrl);
const { runPropertyTranslationPass } = await import(url(runnerSource));
const { propertyTranslationSegments } = await import(propertyUrl);
const home = { id: 'FH1', title: 'T2', description: 'Casa.', published: true };
const generate = async (task, glossaryVersion) => ({ kind: 'complete', propertyRef: task.property.id, locale: task.locale, sourceHash: task.sourceHash, glossaryVersion, segments: propertyTranslationSegments(task.property) });

test('skips current content, distinguishes shared references and resumes capped work', async () => {
  const other = { ...home, title: 'T3' };
  const keys = [];
  const deps = {
    loadCurrent: async (tasks) => { keys.push(tasks.map((x) => x.key)); return new Set([tasks[0].key]); },
    generate,
    save: async () => 'saved',
  };
  const first = await runPropertyTranslationPass([home, home, other, { ...home, published: false }], 'v1', null, 1, deps);
  assert.equal(keys[0].length, 4); // two distinct texts and two locales, duplicates removed
  assert.equal(first.attempted, 1);
  assert.equal(first.saved, 1);
  assert.ok(first.nextCursor);
  const second = await runPropertyTranslationPass([home, other], 'v1', first.nextCursor, 20, { ...deps, loadCurrent: async () => new Set() });
  assert.equal(second.attempted, 2);
  assert.equal(second.nextCursor, null);
});

test('stops at budget exhaustion without advancing past the pending task', async () => {
  let saves = 0;
  const deps = { loadCurrent: async () => new Set(), generate: async () => ({ kind: 'budget_unavailable' }), save: async () => { saves++; return 'saved'; } };
  const result = await runPropertyTranslationPass([home], 'v1', null, 4, deps);
  assert.equal(result.budgetUnavailable, true);
  assert.equal(result.attempted, 0);
  assert.equal(result.nextCursor, null);
  assert.equal(saves, 0);
});

test('does not save changed candidates and continues past individual failures', async () => {
  let i = 0;
  const deps = { loadCurrent: async () => new Set(), generate: async (task, version) => { i++; if (i === 1) throw new Error('network'); return { ...(await generate(task, version)), sourceHash: 'different' }; }, save: async () => { throw new Error('must not save'); } };
  const result = await runPropertyTranslationPass([home], 'v1', null, 4, deps);
  assert.equal(result.attempted, 2);
  assert.equal(result.failed, 2);
  assert.equal(result.saved, 0);
});

test('rechecks source when saving and reports changed properties without exposing data', async () => {
  const deps = { loadCurrent: async () => new Set(), generate, save: async () => 'stale' };
  const result = await runPropertyTranslationPass([home], 'v1', null, 4, deps);
  assert.equal(result.stale, 2);
  assert.equal(result.saved, 0);
  assert.equal(result.nextCursor, null);
  assert.doesNotMatch(JSON.stringify(result), /Casa/);
});

test('counts candidates held for review separately from usable translations', async () => {
  const result = await runPropertyTranslationPass([home], 'v1', null, 4, { loadCurrent:async () => new Set(), generate, save:async () => 'review' });
  assert.equal(result.review, 2);
  assert.equal(result.saved, 0);
});
