import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import ts from 'typescript';
const compile = (s) => ts.transpileModule(s, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const url = (s) => `data:text/javascript;base64,${Buffer.from(s).toString('base64')}`;
const contract = url(compile(await readFile('src/lib/translation-contract.ts', 'utf8')));
const moduleSource = compile(await readFile('src/lib/translation-blog.ts', 'utf8')).replace('./translation-contract', contract);
const { blogTranslationSegments, applyBlogTranslation, applyStoredBlogTranslation, prepareBlogArtifact, prepareBlogMetadataArtifact, applyStoredBlogMetadata } = await import(url(moduleSource));
const { translationSourceHash } = await import(contract);

const post = {
  slug: 'um-artigo', category: 'Vender', title: 'Título', description: 'Descrição', readTime: '5 min',
  author: 'Figueira Home', publishedAt: '2026-01-01', coverImage: '/imagem.webp', coverImageAlt: 'Casa', images: ['/a.webp'],
  blocks: [{ type: 'paragraph', text: 'Texto' }, { type: 'list', items: ['Um', 'Dois'] },
    { type: 'table', lines: ['Tipo  Preço', 'Casa  50 €', '\u0000'] }],
};

test('translates text while preserving article metadata and table separators', () => {
  const source = blogTranslationSegments(post);
  assert.equal(source.some((s) => s.text === '\u0000'), false);
  const output = source.map(({ id, text }) => ({ id, text: id.includes('.line.') ? `EN-${text}` : `English ${text}` }));
  const result = applyBlogTranslation(post, output, 'end_turn');
  assert.equal(result.slug, post.slug);
  assert.deepEqual(result.images, post.images);
  assert.equal(result.author, post.author);
  assert.equal(result.blocks[2].lines[0], 'EN-Tipo  EN-Preço');
  assert.equal(result.blocks[2].lines[2], '\u0000');
  assert.equal(post.blocks[0].text, 'Texto');
});

test('rejects incomplete output and table translations that create extra cells', () => {
  const source = blogTranslationSegments(post);
  assert.equal(applyBlogTranslation(post, source.slice(1), 'end_turn'), null);
  assert.equal(applyBlogTranslation(post, source, 'max_tokens'), null);
  const bad = source.map((s) => s.id.includes('.line.') ? { ...s, text: 'two  cells' } : s);
  assert.equal(applyBlogTranslation(post, bad, 'end_turn'), null);
});

test('keeps the structure of each existing blog article when text is unchanged', async () => {
  const paths = (await readdir('src/content/blog/posts')).filter((p) => p.endsWith('.json'));
  assert.ok(paths.length > 0);
  for (const path of paths) {
    const original = JSON.parse(await readFile(`src/content/blog/posts/${path}`, 'utf8'));
    const output = blogTranslationSegments(original);
    const result = applyBlogTranslation(original, output, 'end_turn');
    assert.ok(result, path);
    assert.deepEqual(JSON.parse(JSON.stringify(result)), original, path);
  }
});

test('uses only a complete current stored translation for the selected language', async () => {
  const segments = blogTranslationSegments(post);
  const stored = { locale: 'en', glossaryVersion: 'v1', sourceHash: await translationSourceHash(segments, 'v1'), segments: segments.map(({ id, text }) => ({ id, text: `EN ${text}` })) };
  const current = await applyStoredBlogTranslation(post, 'en', 'v1', stored);
  assert.equal(current.translated, true);
  assert.equal(current.post.title, 'EN Título');
  assert.ok(await prepareBlogArtifact(post, stored));
  assert.equal(await prepareBlogArtifact({ ...post, title: 'Atualizado' }, stored), null);
  const indexArtifact = await prepareBlogMetadataArtifact(post, stored);
  const indexResult = await applyStoredBlogMetadata(post, 'en', 'v1', indexArtifact);
  assert.equal(indexResult.translated, true);
  assert.equal(indexResult.post.title, 'EN Título');
  assert.equal((await applyStoredBlogMetadata({ ...post, description: 'Alterada' }, 'en', 'v1', indexArtifact)).translated, false);
  for (const [source, locale, version, item] of [[post, 'fr', 'v1', stored], [post, 'en', 'v2', stored], [{ ...post, title: 'Atualizado' }, 'en', 'v1', stored], [post, 'en', 'v1', null]]) {
    const result = await applyStoredBlogTranslation(source, locale, version, item);
    assert.equal(result.translated, false);
    assert.equal(result.post, source);
  }
});
