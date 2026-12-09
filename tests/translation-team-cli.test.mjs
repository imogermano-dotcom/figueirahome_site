import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, copyFileSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join, resolve } from 'node:path';

test('team CLI resumes public profile batches and excludes contact fields', () => {
  const root = process.cwd(); const parent = resolve('.tmp-translation-validation');
  mkdirSync(parent,{recursive:true});
  const temp = mkdtempSync(join(parent,'team-cli-'));
  for (const dir of ['src/lib','src/content/team-translations']) mkdirSync(join(temp,dir),{recursive:true});
  for (const name of ['translation-contract','translation-cost','translation-batches','translation-budget','translation-provider','translation-team','translation-team-generator']) copyFileSync(join(root,'src/lib',`${name}.ts`),join(temp,'src/lib',`${name}.ts`));
  writeFileSync(join(temp,'src/lib/team.ts'), `export const figueiraTeam = [{id:'person',name:'Person',role:'Role',bio:'Public biography',phone:'secret-phone',email:'secret@example.invalid',photo_url:'/private-path',profile_bio:Array.from({length:35},(_,i)=>'Public paragraph '+i)}];\n`);
  writeFileSync(join(temp,'src/content/team-translations/en.json'),'{}\n');
  const preload = join(temp,'fake-services.cjs');
  writeFileSync(preload, `
    const fs = require('node:fs'); const Module = require('node:module'); const original = Module._load;
    const path = ${JSON.stringify(join(temp,'fake-state.json'))};
    const read = () => fs.existsSync(path) ? JSON.parse(fs.readFileSync(path,'utf8')) : { calls:0, reserves:0 };
    const write = (value) => fs.writeFileSync(path,JSON.stringify(value));
    Module._load = function(name) {
      if (name === '@supabase/supabase-js') return { createClient:() => ({ rpc:async (method) => {
        const state=read(); if(method === 'reserve_translation_budget') { state.reserves++; write(state); return {data:process.env.TEST_STOP_AFTER_ONE && state.reserves > 1 ? null : '12345678-1234-1234-1234-123456789abc',error:null}; }
        if(method === 'settle_translation_budget') return {data:true,error:null}; throw new Error('Unexpected RPC');
      } }) }; return original.apply(this,arguments);
    };
    globalThis.fetch = async (_url,options) => {
      if (/secret-phone|secret@example|private-path/.test(options.body)) throw new Error('Private contact field in request');
      const state=read(); state.calls++; write(state);
      const message=JSON.parse(options.body).messages[0].content;
      const segments=JSON.parse(message.slice(message.indexOf('[{')));
      return Response.json({stop_reason:'end_turn',usage:{input_tokens:100,output_tokens:100},content:[{type:'text',text:JSON.stringify(segments)}]});
    };
  `);
  const script = join(root,'docs/plans/gerar-perfil-equipa.cjs');
  const args = ['--require',preload,script,'--member=person','--locale=en','--scope=test','--execute'];
  const env = { ...process.env, TRANSLATION_DATABASE_URL:'https://example.invalid', TRANSLATION_DATABASE_KEY:'sb_secret_test_only', ANTHROPIC_API_KEY:'fake-test-only' };
  const first = spawnSync(process.execPath,args,{cwd:temp,env:{...env,TEST_STOP_AFTER_ONE:'1'},encoding:'utf8'});
  assert.equal(first.status,1);
  assert.equal(JSON.parse(readFileSync(join(temp,'fake-state.json'),'utf8')).calls,1);
  assert.ok(existsSync(join(temp,'.translation-work/team/en/person.json')));
  const second = spawnSync(process.execPath,args,{cwd:temp,env,encoding:'utf8'});
  assert.equal(second.status,0,second.stderr);
  assert.equal(JSON.parse(readFileSync(join(temp,'fake-state.json'),'utf8')).calls,2);
  const raw = readFileSync(join(temp,'src/content/team-translations/en.json'),'utf8');
  assert.equal(JSON.parse(raw).person.reviewed,false);
  assert.doesNotMatch(raw,/secret-phone|secret@example|private-path/);
  assert.equal(existsSync(join(temp,'.translation-work/team/en/person.json')),false);
});
