import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';
const compile = (s) => ts.transpileModule(s, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const url = (s) => `data:text/javascript;base64,${Buffer.from(s).toString('base64')}`;
const contract = url(compile(await readFile('src/lib/translation-contract.ts', 'utf8')));
const property = url(compile(await readFile('src/lib/translation-property.ts', 'utf8')).replace('./translation-contract', contract));
const batches = url(compile(await readFile('src/lib/translation-batches.ts', 'utf8')).replace('./translation-contract', contract));
let source = compile(await readFile('src/lib/translation-property-generator.ts', 'utf8'));
source = source.replace('import "server-only";', '').replace('./translation-property"', `${property}"`)
  .replace('./translation-batches"', `${batches}"`).replace('./translation-contract"', `${contract}"`)
  .replace('import { translatePublicSegments } from "./translation-provider";', 'const translatePublicSegments = (...args) => globalThis.__testTranslate(...args);');
const { generatePropertyTranslation } = await import(url(source));
const { translationSourceHash } = await import(contract);
const { propertyTranslationSegments } = await import(property);
const home = { id: 'FH2460', title: 'T2', description: Array.from({ length: 35 }, (_, i) => `Parágrafo ${i}`).join('\n\n'), published: true };

test('returns complete candidate tied to source and never includes structured fields', async () => {
  let calls = 0;
  globalThis.__testTranslate = async (_c, _s, _l, kind, batch) => { calls++; assert.equal(kind, 'property'); return { kind: 'translated', segments: batch }; };
  try {
    const result = await generatePropertyTranslation({}, 'test', 'en', 'v1', home, 'key');
    assert.equal(result.kind, 'complete');
    assert.equal(result.propertyRef, 'FH2460');
    assert.equal(result.segments.length, 36);
    assert.ok(calls > 1);
    assert.equal(result.sourceHash.length, 64);
  } finally { delete globalThis.__testTranslate; }
});

test('never returns a partial translation or sends unpublished properties', async () => {
  let calls = 0;
  globalThis.__testTranslate = async (_c, _s, _l, _k, batch) => ++calls === 1 ? { kind: 'translated', segments: batch } : { kind: 'budget_unavailable' };
  try {
    assert.deepEqual(await generatePropertyTranslation({}, 'test', 'en', 'v1', home, 'key'), { kind: 'budget_unavailable' });
    assert.equal(calls, 2);
    await assert.rejects(generatePropertyTranslation({}, 'test', 'en', 'v1', { ...home, published: false }, 'key'));
    assert.equal(calls, 2);
  } finally { delete globalThis.__testTranslate; }
});

test('long property resumes stored batches without returning partial output', async () => {
  const identity = { sourceHash:await translationSourceHash(propertyTranslationSegments(home), 'v1'), locale:'en', scope:'test', glossaryVersion:'v1', maxBatches:1 };
  let calls = 0;
  let saved = [];
  globalThis.__testTranslate = async (_c, _s, _l, _k, batch) => { calls++; return { kind:'translated', segments:batch }; };
  try {
    assert.deepEqual(await generatePropertyTranslation({}, 'test', 'en', 'v1', home, 'key', { ...identity, segments:[], onProgress:async (segments) => { saved=segments; } }), { kind:'partial' });
    assert.equal(calls, 1);
    calls = 0;
    assert.equal((await generatePropertyTranslation({}, 'test', 'en', 'v1', home, 'key', { ...identity, segments:saved, onProgress:async () => {} })).kind, 'complete');
    assert.equal(calls, 1);
    calls = 0;
    await assert.rejects(generatePropertyTranslation({}, 'test', 'en', 'v1', { ...home, title:'T3' }, 'key', { ...identity, segments:saved, onProgress:async () => {} }), /checkpoint/);
    assert.equal(calls, 0);
  } finally { delete globalThis.__testTranslate; }
});
