import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, copyFileSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join, resolve } from 'node:path';

test('blog CLI resumes across processes and exposes only a complete article', () => {
  const root = process.cwd();
  const parent = resolve('.tmp-translation-validation');
  mkdirSync(parent, { recursive:true });
  const temp = mkdtempSync(join(parent, 'blog-cli-'));
  for (const dir of ['src/lib','src/content/blog/posts','src/content/blog-translations/en']) mkdirSync(join(temp,dir), { recursive:true });
  for (const name of ['translation-contract','translation-cost','translation-batches','translation-budget','translation-provider','translation-blog','translation-blog-generator']) copyFileSync(join(root,'src/lib',`${name}.ts`), join(temp,'src/lib',`${name}.ts`));
  const meta = { slug:'artigo', category:'Casas', title:'Título', description:'Descrição', readTime:'5 min', author:'Figueira' };
  const post = { ...meta, images:[], blocks:Array.from({length:35}, (_,i) => ({ type:'paragraph', text:`Parágrafo ${i}` })) };
  writeFileSync(join(temp,'src/content/blog/index.json'), JSON.stringify([meta]));
  writeFileSync(join(temp,'src/content/blog/posts/artigo.json'), JSON.stringify(post));
  writeFileSync(join(temp,'src/content/blog-translations/en/manifest.json'), '[]\n');
  writeFileSync(join(temp,'src/content/blog-translations/en/index.json'), '{}\n');
  const preload = join(temp,'fake-services.cjs');
  writeFileSync(preload, `
    const fs = require('node:fs'); const Module = require('node:module'); const original = Module._load;
    const path = ${JSON.stringify(join(temp,'fake-state.json'))};
    const read = () => fs.existsSync(path) ? JSON.parse(fs.readFileSync(path,'utf8')) : { calls:0, reserves:0 };
    const write = (value) => fs.writeFileSync(path, JSON.stringify(value));
    Module._load = function(name) {
      if (name === '@supabase/supabase-js') return { createClient:() => ({ rpc:async (method) => {
        const state = read();
        if (method === 'reserve_translation_budget') { state.reserves++; write(state); return {data:process.env.TEST_STOP_AFTER_ONE && state.reserves > 1 ? null : '12345678-1234-1234-1234-123456789abc',error:null}; }
        if (method === 'settle_translation_budget') return {data:true,error:null}; throw new Error('Unexpected RPC');
      } }) };
      return original.apply(this, arguments);
    };
    globalThis.fetch = async (_url, options) => {
      const state = read(); state.calls++; write(state);
      const message = JSON.parse(options.body).messages[0].content;
      const segments = JSON.parse(message.slice(message.indexOf('[{')));
      return Response.json({stop_reason:'end_turn',usage:{input_tokens:100,output_tokens:100},content:[{type:'text',text:JSON.stringify(segments)}]});
    };
  `);
  const script = join(root,'docs/plans/gerar-artigo.cjs');
  const args = ['--require',preload,script,'--slug=artigo','--locale=en','--scope=test','--execute'];
  const env = { ...process.env, TRANSLATION_DATABASE_URL:'https://example.invalid', TRANSLATION_DATABASE_KEY:'sb_secret_test_only', ANTHROPIC_API_KEY:'fake-test-only' };
  const first = spawnSync(process.execPath, args, { cwd:temp, env:{...env, TEST_STOP_AFTER_ONE:'1'}, encoding:'utf8' });
  assert.equal(first.status, 1);
  assert.equal(JSON.parse(readFileSync(join(temp,'fake-state.json'),'utf8')).calls, 1);
  assert.deepEqual(JSON.parse(readFileSync(join(temp,'src/content/blog-translations/en/manifest.json'),'utf8')), []);
  assert.ok(existsSync(join(temp,'.translation-work/blog/en/artigo.json')));
  const second = spawnSync(process.execPath, args, { cwd:temp, env, encoding:'utf8' });
  assert.equal(second.status, 0, second.stderr);
  assert.equal(JSON.parse(readFileSync(join(temp,'fake-state.json'),'utf8')).calls, 2);
  assert.deepEqual(JSON.parse(readFileSync(join(temp,'src/content/blog-translations/en/manifest.json'),'utf8')), ['artigo']);
  assert.ok(JSON.parse(readFileSync(join(temp,'src/content/blog-translations/en/index.json'),'utf8')).artigo);
  assert.equal(existsSync(join(temp,'.translation-work/blog/en/artigo.json')), false);
});
