import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';
const compile = (s) => ts.transpileModule(s, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const url = (s) => `data:text/javascript;base64,${Buffer.from(s).toString('base64')}`;
const contract = url(compile(await readFile('src/lib/translation-contract.ts', 'utf8')));
const blog = url(compile(await readFile('src/lib/translation-blog.ts', 'utf8')).replace('./translation-contract', contract));
let source = compile(await readFile('src/lib/translation-blog-server.ts', 'utf8')).replace('import "server-only";', '').replace('./translation-blog"', `${blog}"`);
source = source.replaceAll(/import\("@\/content\/blog-translations\/(?:en|fr)\/index.json"\)/g, 'Promise.resolve({default:globalThis.__blogIndex})')
  .replaceAll(/import\("@\/content\/blog-translations\/(?:en|fr)\/manifest.json"\)/g, 'Promise.resolve({default:globalThis.__blogManifest})')
  .replace('import(`@/content/blog-translations/${locale}/${post.slug}.json`)', 'Promise.resolve({default:globalThis.__blogArtifact})');
const { getTranslatedBlogPost, getTranslatedBlogIndex } = await import(url(source));
const { blogTranslationSegments, prepareBlogMetadataArtifact } = await import(blog);
const { translationSourceHash } = await import(contract);

test('index and article use only available, current artifacts without importing other articles', async () => {
  const post = { slug:'artigo', title:'Título', description:'Descrição', category:'Casas', readTime:'5 min', author:'Figueira', images:[], blocks:[{type:'paragraph',text:'Texto.'}] };
  const original = blogTranslationSegments(post);
  const candidate = { locale:'en', glossaryVersion:'v1', sourceHash:await translationSourceHash(original, 'v1'), segments:original.map(({id,text})=>({id,text:`EN ${text}`})) };
  globalThis.__blogIndex = { artigo:await prepareBlogMetadataArtifact(post, candidate) };
  globalThis.__blogManifest = ['artigo'];
  globalThis.__blogArtifact = candidate;
  try {
    assert.equal((await getTranslatedBlogPost(post, 'en', 'v1')).post.title, 'EN Título');
    assert.equal((await getTranslatedBlogIndex([post], 'en', 'v1'))[0].post.title, 'EN Título');
    assert.equal((await getTranslatedBlogPost({ ...post, description:'Atualizado' }, 'en', 'v1')).translated, false);
    assert.equal((await getTranslatedBlogIndex([{ ...post, description:'Atualizado' }], 'en', 'v1'))[0].translated, false);
    globalThis.__blogManifest = [];
    assert.equal((await getTranslatedBlogPost(post, 'en', 'v1')).translated, false);
    assert.equal((await getTranslatedBlogIndex([post], 'en', 'v1'))[0].translated, false);
  } finally { delete globalThis.__blogIndex; delete globalThis.__blogManifest; delete globalThis.__blogArtifact; }
});
