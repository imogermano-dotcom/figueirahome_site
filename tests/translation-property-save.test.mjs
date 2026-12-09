import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';
const compile = (s) => ts.transpileModule(s, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const url = (s) => `data:text/javascript;base64,${Buffer.from(s).toString('base64')}`;
const contractUrl = url(compile(await readFile('src/lib/translation-contract.ts', 'utf8')));
const propertyUrl = url(compile(await readFile('src/lib/translation-property.ts', 'utf8')).replace('./translation-contract', contractUrl));
const source = compile(await readFile('src/lib/translation-property-save.ts', 'utf8')).replace('import "server-only";', '').replace('./translation-property', propertyUrl).replace('./translation-contract', contractUrl);
const { savePropertyTranslation } = await import(url(source));
const { translationSourceHash } = await import(contractUrl);
const { propertyTranslationSegments } = await import(propertyUrl);
const home = { id: 'FH2460', title: 'T2 1A', description: 'Descrição atual.', published: true };

test('checks the matching current unit among repeated references before saving', async () => {
  const sourceSegments = propertyTranslationSegments(home);
  const candidate = { kind: 'complete', propertyRef: home.id, locale: 'en', glossaryVersion: 'v1', sourceHash: await translationSourceHash(sourceSegments, 'v1'), segments: sourceSegments };
  const writes = [];
  const client = { from: () => ({ upsert: async (row, options) => { writes.push({ row, options }); return { error: null }; } }) };
  const other = { ...home, title: 'T2 2A' };
  assert.equal(await savePropertyTranslation(client, candidate, async () => [other, home]), 'saved');
  assert.equal(writes.length, 1);
  assert.equal(writes[0].row.source_hash, candidate.sourceHash);
  assert.equal(writes[0].row.review_required, false);
  assert.equal(writes[0].options.onConflict, 'property_ref,locale,source_hash,glossary_version');
  assert.equal(await savePropertyTranslation(client, candidate, async () => [other]), 'stale');
  assert.equal(await savePropertyTranslation(client, candidate, async () => [{ ...home, published: false }]), 'stale');
  assert.equal(writes.length, 1);
  await assert.rejects(savePropertyTranslation(client, { ...candidate, segments: [] }, async () => [home]), /Invalid translation/);
  assert.equal(writes.length, 1);
});

test('stores number mismatch for review rather than repeatedly buying it', async () => {
  const sourceSegments = propertyTranslationSegments(home);
  const segments = sourceSegments.map((item) => ({ ...item, text:item.text.replace('T2', 'T3') }));
  const candidate = { kind:'complete', propertyRef:home.id, locale:'en', glossaryVersion:'v1', sourceHash:await translationSourceHash(sourceSegments, 'v1'), segments };
  const writes = [];
  const client = { from:() => ({ upsert:async (row) => { writes.push(row); return { error:null }; } }) };
  assert.equal(await savePropertyTranslation(client, candidate, async () => [home]), 'review');
  assert.equal(writes[0].review_required, true);
});
