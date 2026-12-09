import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';
const compile = (s) => ts.transpileModule(s, { compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022} }).outputText;
const url = (s) => `data:text/javascript;base64,${Buffer.from(s).toString('base64')}`;
const contract = url(compile(await readFile('src/lib/translation-contract.ts','utf8')));
const team = url(compile(await readFile('src/lib/translation-team.ts','utf8')).replace('./translation-contract',contract));
const server = compile(await readFile('src/lib/translation-team-server.ts','utf8')).replace('import "server-only";','').replace('./translation-team"',`${team}"`)
  .replaceAll(/import\("@\/content\/team-translations\/(?:en|fr).json"\)/g,'Promise.resolve({default:globalThis.__teamDictionary})');
const { getLocalizedTeam } = await import(url(server));
const { teamTranslationSegments } = await import(team);
const { translationSourceHash } = await import(contract);

test('team dictionary requires review state and current source', async () => {
  const member = { id:'person',name:'Person',role:'Consultora',bio:'Public bio',phone:null,email:null,photo_url:'/portrait.webp' };
  const segments = teamTranslationSegments(member);
  const candidate = { locale:'en', glossaryVersion:'v1', sourceHash:await translationSourceHash(segments,'v1'), reviewed:false, segments:segments.map(({id,text})=>({id,text:`EN ${text}`})) };
  globalThis.__teamDictionary = { person:candidate };
  try {
    const result = (await getLocalizedTeam([member],'en','v1'))[0];
    assert.equal(result.translated,true); assert.equal(result.reviewed,false);
    assert.equal((await getLocalizedTeam([{...member,bio:'Changed'}],'en','v1'))[0].translated,false);
    delete candidate.reviewed;
    assert.equal((await getLocalizedTeam([member],'en','v1'))[0].translated,false);
  } finally { delete globalThis.__teamDictionary; }
});
