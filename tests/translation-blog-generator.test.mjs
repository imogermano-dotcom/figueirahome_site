import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';
const compile = (s) => ts.transpileModule(s, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const url = (s) => `data:text/javascript;base64,${Buffer.from(s).toString('base64')}`;
const contract = url(compile(await readFile('src/lib/translation-contract.ts', 'utf8')));
const blog = url(compile(await readFile('src/lib/translation-blog.ts', 'utf8')).replace('./translation-contract', contract));
const batches = url(compile(await readFile('src/lib/translation-batches.ts', 'utf8')).replace('./translation-contract', contract));
let source = compile(await readFile('src/lib/translation-blog-generator.ts', 'utf8'));
source = source.replace('import "server-only";', '').replace('./translation-blog"', `${blog}"`)
  .replace('./translation-batches"', `${batches}"`).replace('./translation-contract"', `${contract}"`)
  .replace('import { translatePublicSegments } from "./translation-provider";', 'const translatePublicSegments = (...args) => globalThis.__testTranslate(...args);');
const { generateBlogTranslation } = await import(url(source));
const { translationSourceHash } = await import(contract);
const { blogTranslationSegments } = await import(blog);
const post = { slug: 'a', category: 'Mercado', title: 'Título', description: 'Resumo', readTime: '5 min', author: 'Figueira Home', images: [], blocks: Array.from({ length: 35 }, (_, i) => ({ type: 'paragraph', text: `Texto ${i}` })) };

test('generates a complete article from sequential batches without changing the original', async () => {
  let calls = 0;
  globalThis.__testTranslate = async (_c, _s, _l, kind, batch) => {
    calls++;
    assert.equal(kind, 'blog');
    return { kind: 'translated', segments: batch.map(({ id, text }) => ({ id, text: `EN ${text}` })) };
  };
  try {
    const result = await generateBlogTranslation({}, 'test', 'en', 'v1', post, 'test-key');
    assert.equal(result.kind, 'complete');
    assert.ok(calls > 1);
    assert.equal(result.post.blocks[34].text, 'EN Texto 34');
    assert.equal(post.blocks[34].text, 'Texto 34');
    assert.equal(result.sourceHash.length, 64);
  } finally { delete globalThis.__testTranslate; }
});

test('budget exhaustion never returns a partly translated article', async () => {
  let calls = 0;
  globalThis.__testTranslate = async (_c, _s, _l, _k, batch) => ++calls === 1 ? { kind: 'translated', segments: batch } : { kind: 'budget_unavailable' };
  try {
    assert.deepEqual(await generateBlogTranslation({}, 'test', 'fr', 'v1', post, 'key'), { kind: 'budget_unavailable' });
    assert.equal(calls, 2);
  } finally { delete globalThis.__testTranslate; }
});

test('resumes complete stored batches without buying them again', async () => {
  let calls = 0;
  let checkpoint = [];
  const identity = { sourceHash:await translationSourceHash(blogTranslationSegments(post), 'v1'), locale:'en', scope:'test', glossaryVersion:'v1' };
  globalThis.__testTranslate = async (_c, _s, _l, _k, batch) => ++calls === 1 ? { kind:'translated', segments:batch } : { kind:'budget_unavailable' };
  try {
    assert.deepEqual(await generateBlogTranslation({}, 'test', 'en', 'v1', post, 'key', { ...identity, segments:[], onProgress:async (segments) => { checkpoint = segments; } }), { kind:'budget_unavailable' });
    assert.ok(checkpoint.length > 0);
    calls = 0;
    globalThis.__testTranslate = async (_c, _s, _l, _k, batch) => { calls++; return { kind:'translated', segments:batch }; };
    const result = await generateBlogTranslation({}, 'test', 'en', 'v1', post, 'key', { ...identity, segments:checkpoint, onProgress:async (segments) => { checkpoint = segments; } });
    assert.equal(result.kind, 'complete');
    assert.equal(calls, 1);
    calls = 0;
    await assert.rejects(generateBlogTranslation({}, 'test', 'en', 'v1', post, 'key', { ...identity, segments:checkpoint.slice(1), onProgress:async () => {} }), /checkpoint/);
    await assert.rejects(generateBlogTranslation({}, 'test', 'en', 'v1', { ...post, title:'Changed' }, 'key', { ...identity, segments:checkpoint, onProgress:async () => {} }), /checkpoint/);
    await assert.rejects(generateBlogTranslation({}, 'production', 'en', 'v1', post, 'key', { ...identity, segments:checkpoint, onProgress:async () => {} }), /checkpoint/);
    assert.equal(calls, 0);
  } finally { delete globalThis.__testTranslate; }
});
