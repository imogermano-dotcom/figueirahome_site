import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';
const compile = (s) => ts.transpileModule(s, { compilerOptions: { module:ts.ModuleKind.ESNext, target:ts.ScriptTarget.ES2022 } }).outputText;
const url = (s) => `data:text/javascript;base64,${Buffer.from(s).toString('base64')}`;
const contract = url(compile(await readFile('src/lib/translation-contract.ts','utf8')));
const batches = url(compile(await readFile('src/lib/translation-batches.ts','utf8')).replace('./translation-contract',contract));
const team = url(compile(await readFile('src/lib/translation-team.ts','utf8')).replace('./translation-contract',contract));
const code = compile(await readFile('src/lib/translation-team-generator.ts','utf8')).replace('import "server-only";','').replace('./translation-batches"',`${batches}"`).replace('./translation-contract"',`${contract}"`).replace('./translation-team"',`${team}"`)
  .replace('import { translatePublicSegments } from "./translation-provider";', 'const translatePublicSegments = (...args) => globalThis.__teamTranslate(...args);');
const { generateTeamTranslation } = await import(url(code));
const { applyTeamTranslation } = await import(team);
const member = { id:'person',name:'Person',role:'Consultora',bio:'Public biography',profile_bio:['Public profile'],phone:'secret-phone',email:'secret@example.invalid',photo_url:'/private-path' };

test('generator sends only public profile segments and preserves other fields', async () => {
  globalThis.__teamTranslate = async (_c,_s,_l,kind,batch) => {
    assert.equal(kind,'site');
    assert.doesNotMatch(JSON.stringify(batch),/secret-phone|secret@example|private-path/);
    return {kind:'translated',segments:batch.map(({id,text})=>({id,text:`EN ${text}`}))};
  };
  try {
    const result = await generateTeamTranslation({},'test','en','v1',member,'fake');
    assert.equal(result.kind,'complete');
    const translated = await applyTeamTranslation(member,'en','v1',result.translation);
    assert.equal(translated.member.bio,'EN Public biography');
    assert.equal(translated.member.phone,member.phone);
  } finally { delete globalThis.__teamTranslate; }
});
