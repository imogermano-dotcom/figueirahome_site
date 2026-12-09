import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, copyFileSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join, resolve } from 'node:path';

test('legal CLI resumes persisted batches across processes without external calls', () => {
  const root = process.cwd();
  const parent = resolve('.tmp-translation-validation');
  mkdirSync(parent, { recursive:true });
  const temp = mkdtempSync(join(parent, 'legal-cli-'));
  for (const dir of ['src/lib','src/app/politica-privacidade','src/content/legal/sources','src/content/legal/translations']) mkdirSync(join(temp,dir), { recursive:true });
  for (const name of ['translation-contract','translation-cost','translation-batches','translation-budget','translation-provider','translation-legal-generator']) copyFileSync(join(root,'src/lib',`${name}.ts`), join(temp,'src/lib',`${name}.ts`));
  copyFileSync(join(root,'src/app/politica-privacidade/page.tsx'), join(temp,'src/app/politica-privacidade/page.tsx'));
  copyFileSync(join(root,'src/content/legal/sources/privacy.json'), join(temp,'src/content/legal/sources/privacy.json'));
  writeFileSync(join(temp,'src/content/legal/translations/privacy-en.json'), '{"status":"missing"}\n');
  const preload = join(temp,'fake-services.cjs');
  writeFileSync(preload, `
    const fs = require('node:fs');
    const Module = require('node:module');
    const original = Module._load;
    const statePath = ${JSON.stringify(join(temp,'fake-state.json'))};
    const read = () => fs.existsSync(statePath) ? JSON.parse(fs.readFileSync(statePath,'utf8')) : { calls:0, reserves:0 };
    const write = (value) => fs.writeFileSync(statePath, JSON.stringify(value));
    Module._load = function(name, parent, isMain) {
      if (name === '@supabase/supabase-js') return { createClient: () => ({ rpc:async (method) => {
        const state = read();
        if (method === 'reserve_translation_budget') { state.reserves++; write(state); return { data: process.env.TEST_STOP_AFTER_ONE && state.reserves > 1 ? null : '12345678-1234-1234-1234-123456789abc', error:null }; }
        if (method === 'settle_translation_budget') return { data:true, error:null };
        throw new Error('Unexpected mock RPC');
      } }) };
      return original.apply(this, arguments);
    };
    globalThis.fetch = async (_url, options) => {
      const state = read(); state.calls++; write(state);
      const message = JSON.parse(options.body).messages[0].content;
      const segments = JSON.parse(message.slice(message.indexOf('[{')));
      return Response.json({ stop_reason:'end_turn', usage:{input_tokens:100,output_tokens:100}, content:[{type:'text',text:JSON.stringify(segments)}] });
    };
  `);
  const script = join(root,'docs/plans/gerar-politica.cjs');
  const args = ['--require',preload,script,'--document=privacy','--locale=en','--scope=test','--execute'];
  const env = { ...process.env, TRANSLATION_DATABASE_URL:'https://example.invalid', TRANSLATION_DATABASE_KEY:'sb_secret_test_only', ANTHROPIC_API_KEY:'fake-test-only' };
  const first = spawnSync(process.execPath, args, { cwd:temp, env:{...env, TEST_STOP_AFTER_ONE:'1'}, encoding:'utf8' });
  assert.equal(first.status, 1);
  assert.equal(JSON.parse(readFileSync(join(temp,'fake-state.json'),'utf8')).calls, 1);
  assert.ok(existsSync(join(temp,'.translation-work/legal/privacy-en.json')));
  const second = spawnSync(process.execPath, args, { cwd:temp, env, encoding:'utf8' });
  assert.equal(second.status, 0, second.stderr);
  assert.equal(JSON.parse(readFileSync(join(temp,'fake-state.json'),'utf8')).calls, 2);
  const artifact = JSON.parse(readFileSync(join(temp,'src/content/legal/translations/privacy-en.json'),'utf8'));
  assert.equal(artifact.status, 'candidate');
  assert.equal(artifact.reviewed, false);
  assert.equal(existsSync(join(temp,'.translation-work/legal/privacy-en.json')), false);
});
