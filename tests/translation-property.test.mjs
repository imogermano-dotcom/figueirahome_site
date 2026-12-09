import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';
const compile = (s) => ts.transpileModule(s, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const url = (s) => `data:text/javascript;base64,${Buffer.from(s).toString('base64')}`;
const contractUrl = url(compile(await readFile('src/lib/translation-contract.ts', 'utf8')));
const contract = await import(contractUrl);
const propertySource = compile(await readFile('src/lib/translation-property.ts', 'utf8')).replace('./translation-contract', contractUrl);
const { propertyTranslationSegments, applyPropertyTranslation, propertyTranslationNumbersMatch } = await import(url(propertySource));

const property = { id: 'FH42', title: 'Moradia T2', description: 'Primeiro.\n\nSegundo.', published: true, price: 100, location: 'Buarcos', images: [] };
test('current translation preserves property facts and paragraph separators', async () => {
  const source = propertyTranslationSegments(property);
  const translated = source.map((item) => ({ id: item.id, text: `EN ${item.text}` }));
  const stored = { locale: 'en', glossaryVersion: 'v1', sourceHash: await contract.translationSourceHash(source, 'v1'), segments: translated };
  const result = await applyPropertyTranslation({ ...property, price: 120 }, 'en', 'v1', stored);
  assert.equal(result.translated, true);
  assert.equal(result.property.description, 'EN Primeiro.\n\nEN Segundo.');
  assert.equal(result.property.price, 120);
  assert.equal(result.property.location, 'Buarcos');
  assert.deepEqual(result.property.images, []);
});

test('changed text, missing translation and unpublished property fail safely', async () => {
  const source = propertyTranslationSegments(property);
  const stored = { locale: 'en', glossaryVersion: 'v1', sourceHash: await contract.translationSourceHash(source, 'v1'), segments: source };
  const changed = { ...property, description: 'Texto atual.' };
  assert.deepEqual(await applyPropertyTranslation(changed, 'en', 'v1', stored), { property: changed, translated: false });
  assert.deepEqual(await applyPropertyTranslation(property, 'fr', 'v1', null), { property, translated: false });
  assert.equal(await applyPropertyTranslation({ ...property, published: false }, 'en', 'v1', stored), null);
});

test('changed numeric facts cause a Portuguese fallback, while m2 and m² match', async () => {
  const original = { ...property, description:'Área 120 m2; preço estimado 190.000 €.' };
  const source = propertyTranslationSegments(original);
  const stored = { locale:'en', glossaryVersion:'v1', sourceHash:await contract.translationSourceHash(source,'v1'), segments:source.map((item) => ({ ...item, text:item.text.replace('m2','m²') })) };
  assert.equal(propertyTranslationNumbersMatch(source, stored.segments), true);
  assert.equal((await applyPropertyTranslation(original, 'en', 'v1', stored)).translated, true);
  stored.segments[1].text = stored.segments[1].text.replace('120', '150');
  const result = await applyPropertyTranslation(original, 'en', 'v1', stored);
  assert.equal(result.translated, false);
  assert.equal(result.property.description, original.description);
});

test('splits an oversized paragraph while preserving its whitespace and source hash', async () => {
  const description = ('Casa com excelente luz e espaço exterior junto ao mar.  '.repeat(240)) + 'Final.';
  const original = { ...property, description };
  const segments = propertyTranslationSegments(original);
  assert.ok(segments.length > 2);
  assert.ok(segments.every((segment) => new TextEncoder().encode(JSON.stringify([segment])).byteLength <= 6000));
  const stored = { locale:'en', glossaryVersion:'v1', sourceHash:await contract.translationSourceHash(segments, 'v1'), segments };
  assert.equal((await applyPropertyTranslation(original, 'en', 'v1', stored)).property.description, description);
  const changed = { ...original, description:description.replace('mar.  Casa', 'mar.   Casa') };
  assert.equal((await applyPropertyTranslation(changed, 'en', 'v1', stored)).translated, false);
  assert.throws(() => propertyTranslationSegments({ ...property, description:'x'.repeat(7000) }), /unbreakable/);
  const withNumber = 'a '.repeat(1494) + 'preço € 190 000 m² junto ao mar. ' + 'texto adicional '.repeat(500);
  const numberChunks = propertyTranslationSegments({ ...property, description:withNumber });
  assert.ok(numberChunks.some((item) => item.text.includes('€ 190 000 m²')));
});
