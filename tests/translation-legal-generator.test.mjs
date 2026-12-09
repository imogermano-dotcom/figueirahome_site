import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import ts from 'typescript';

const require = createRequire(import.meta.url);
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const { extractLegalSource } = require('../docs/plans/extrair-politicas.cjs');
const compile = (s) => ts.transpileModule(s, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const url = (s) => `data:text/javascript;base64,${Buffer.from(s).toString('base64')}`;
const contract = url(compile(await readFile('src/lib/translation-contract.ts', 'utf8')));
const batches = url(compile(await readFile('src/lib/translation-batches.ts', 'utf8')).replace('./translation-contract', contract));
let code = compile(await readFile('src/lib/translation-legal-generator.ts', 'utf8'));
code = code.replace('import "server-only";', '').replace('./translation-batches"', `${batches}"`)
  .replace('./translation-contract"', `${contract}"`)
  .replace('import { translatePublicSegments } from "./translation-provider";', 'const translatePublicSegments = (...args) => globalThis.__testLegalTranslate(...args);');
const { generateLegalTranslation, validateLegalMarkers, reconstructLegalTranslation } = await import(url(code));
const { translationSourceHash } = await import(contract);

test('current legal drafts reconstruct from the current source and remain unreviewed', async () => {
  for (const document of ['privacy', 'cookies']) {
    const source = extractLegalSource(document, 'translation-preview');
    for (const locale of ['en', 'fr']) {
      const artifact = JSON.parse(await readFile(`src/content/legal/translations/${document}-${locale}.json`, 'utf8'));
      assert.equal(artifact.status, 'candidate');
      assert.equal(artifact.reviewed, false);
      const paragraphs = await reconstructLegalTranslation(source, artifact.candidate, locale, 'v1');
      assert.equal(paragraphs?.length, source.segments.length);
    }
  }
});

test('real public privacy text produces a complete candidate in bounded batches', async () => {
  const source = extractLegalSource('privacy');
  let count = 0;
  globalThis.__testLegalTranslate = async (_client, _scope, _locale, kind, batch) => {
    count++;
    assert.equal(kind, 'legal');
    return { kind: 'translated', segments: batch.map(({ id, text }) => ({ id, text: `Translated ${text}` })) };
  };
  try {
    const result = await generateLegalTranslation({}, 'test', 'en', 'v1', source, 'fake-key');
    assert.equal(result.kind, 'complete');
    assert.equal(result.sourceHash, source.hash);
    assert.equal(result.segments.length, source.segments.length);
    assert.ok(count > 1);
  } finally { delete globalThis.__testLegalTranslate; }
});

test('rejects changes to legal numbers, contact addresses and opt-out word', () => {
  const source = [{ id: 'p', text: 'Artigo 6, contacte geral@figueirahome.pt ou envie PARAR.' }];
  for (const text of ['Article 7, email geral@figueirahome.pt or send PARAR.', 'Article 6, email wrong@example.org or send PARAR.', 'Article 6, email geral@figueirahome.pt or send STOP.']) {
    assert.equal(validateLegalMarkers(source, [{ id: 'p', text }]), null);
  }
  assert.ok(validateLegalMarkers(source, [{ id: 'p', text: 'Article 6, email geral@figueirahome.pt or send PARAR.' }]));
});

test('changed inline markup or an exhausted budget never produces a candidate', async () => {
  const source = extractLegalSource('privacy');
  globalThis.__testLegalTranslate = async (_c, _s, _l, _k, batch) => ({ kind: 'translated', segments: batch.map(({ id, text }) => ({ id, text: text.replace('⟦0⟧', '') })) });
  try { await assert.rejects(generateLegalTranslation({}, 'test', 'fr', 'v1', source, 'fake'), /markers/); }
  finally { delete globalThis.__testLegalTranslate; }
  let count = 0;
  globalThis.__testLegalTranslate = async (_c, _s, _l, _k, batch) => ++count === 1 ? { kind: 'translated', segments: batch } : { kind: 'budget_unavailable' };
  try { assert.deepEqual(await generateLegalTranslation({}, 'test', 'fr', 'v1', source, 'fake'), { kind: 'budget_unavailable' }); }
  finally { delete globalThis.__testLegalTranslate; }
});

test('reconstructs trusted links, escapes generated HTML and rejects stale text', async () => {
  const source = extractLegalSource('privacy', 'translation-preview');
  globalThis.__testLegalTranslate = async (_c, _s, _l, _k, batch) => ({ kind: 'translated', segments: batch.map(({ id, text }) => ({ id, text })) });
  try {
    const candidate = await generateLegalTranslation({}, 'test', 'en', 'v1', source, 'fake');
    assert.equal(candidate.kind, 'complete');
    candidate.segments[0].text += '<script>alert("x")</script>';
    const paragraphs = await reconstructLegalTranslation(source, candidate, 'en', 'v1');
    assert.ok(paragraphs);
    globalThis.__legalReact = React;
    const component = ts.transpileModule(await readFile('src/components/legal-translated-content.tsx', 'utf8'), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.React } }).outputText;
    const { LegalTranslatedContent } = await import(url('const React = globalThis.__legalReact;\n' + component));
    const html = renderToStaticMarkup(React.createElement(LegalTranslatedContent, { paragraphs }));
    assert.ok(html.includes('href="mailto:geral@figueirahome.pt"'));
    assert.ok(html.includes('&lt;script&gt;'));
    assert.ok(!html.includes('<script>'));
    assert.equal(await reconstructLegalTranslation({ ...source, hash: '0'.repeat(64) }, candidate, 'en', 'v1'), null);
    assert.equal(await reconstructLegalTranslation(source, candidate, 'fr', 'v1'), null);
    assert.equal(await reconstructLegalTranslation(source, candidate, 'en', 'v2'), null);
  } finally { delete globalThis.__testLegalTranslate; delete globalThis.__legalReact; }
});

test('legal generation resumes only complete batches from the same source and budget scope', async () => {
  const source = extractLegalSource('privacy', 'translation-preview');
  const identity = { sourceHash:source.hash, textHash:await translationSourceHash(source.segments, 'v1'), locale:'en', scope:'test', glossaryVersion:'v1' };
  let saved = [];
  let calls = 0;
  globalThis.__testLegalTranslate = async (_c, _s, _l, _k, batch) => ++calls === 1 ? { kind:'translated', segments:batch } : { kind:'budget_unavailable' };
  try {
    assert.deepEqual(await generateLegalTranslation({}, 'test', 'en', 'v1', source, 'fake', { ...identity, segments:[], onProgress:async (segments) => { saved = segments; } }), { kind:'budget_unavailable' });
    calls = 0;
    globalThis.__testLegalTranslate = async (_c, _s, _l, _k, batch) => { calls++; return { kind:'translated', segments:batch }; };
    assert.equal((await generateLegalTranslation({}, 'test', 'en', 'v1', source, 'fake', { ...identity, segments:saved, onProgress:async () => {} })).kind, 'complete');
    assert.equal(calls, 1);
    calls = 0;
    await assert.rejects(generateLegalTranslation({}, 'test', 'en', 'v1', { ...source, hash:'0'.repeat(64) }, 'fake', { ...identity, segments:saved, onProgress:async () => {} }), /checkpoint/);
    assert.equal(calls, 0);
  } finally { delete globalThis.__testLegalTranslate; }
});
