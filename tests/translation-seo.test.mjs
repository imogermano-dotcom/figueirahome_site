import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';
const compile = (s) => ts.transpileModule(s, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const url = (s) => `data:text/javascript;base64,${Buffer.from(s).toString('base64')}`;
const routing = url(compile(await readFile('src/lib/translation-routing.ts', 'utf8')));
const { localizedSeo, localizedSitemapEntries } = await import(url(compile(await readFile('src/lib/translation-seo.ts', 'utf8')).replace('./translation-routing', routing)));

test('only available locales appear as alternates and fallback is not indexed', () => {
  const base = 'https://figueirahome.pt';
  const english = localizedSeo(base, '/blog/artigo', 'en', ['en']);
  assert.equal(english.canonical, 'https://figueirahome.pt/en/blog/artigo');
  assert.deepEqual(english.languages, { 'pt-PT':'https://figueirahome.pt/blog/artigo', 'x-default':'https://figueirahome.pt/blog/artigo', 'en-GB':'https://figueirahome.pt/en/blog/artigo' });
  assert.equal(english.index, true);
  const frenchFallback = localizedSeo(base, '/blog/artigo', 'fr', ['en']);
  assert.equal(frenchFallback.canonical, 'https://figueirahome.pt/blog/artigo');
  assert.equal(frenchFallback.languages, undefined);
  assert.equal(frenchFallback.index, false);
});

test('sitemap excludes missing translations and deduplicates available languages', () => {
  const date = new Date('2026-11-01T00:00:00Z');
  const entries = localizedSitemapEntries('https://figueirahome.pt','/imoveis/fh1',['fr','fr'],date);
  assert.deepEqual(entries.map((entry) => entry.url), ['https://figueirahome.pt/imoveis/fh1','https://figueirahome.pt/fr/imoveis/fh1']);
  assert.ok(entries.every((entry) => entry.lastModified === date && !Object.hasOwn(entry.alternates.languages,'en-GB')));
  assert.throws(() => localizedSitemapEntries('https://figueirahome.pt','/',[],new Date('invalid')));
});

test('refuses unsafe origins, locale-prefixed source paths and query strings', () => {
  for (const [base,path] of [['http://example.com','/'],['https://example.com/path','/'],['https://example.com','/en/blog'],['https://example.com','//outside'],['https://example.com','/blog?x=1']]) {
    assert.throws(() => localizedSeo(base, path, 'pt', []));
  }
});
