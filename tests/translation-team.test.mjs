import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';
import { createRequire } from 'node:module';
const compile = (s) => ts.transpileModule(s, { compilerOptions: { module:ts.ModuleKind.ESNext, target:ts.ScriptTarget.ES2022 } }).outputText;
const url = (s) => `data:text/javascript;base64,${Buffer.from(s).toString('base64')}`;
const contract = url(compile(await readFile('src/lib/translation-contract.ts','utf8')));
const team = await import(url(compile(await readFile('src/lib/translation-team.ts','utf8')).replace('./translation-contract',contract)));
const { translationSourceHash } = await import(contract);

test('team drafts match current public profiles and retain written digits', async () => {
  const require = createRequire(import.meta.url);
  const { figueiraTeam } = require('../src/lib/team.ts');
  for (const locale of ['en', 'fr']) {
    const drafts = JSON.parse(await readFile(`src/content/team-translations/${locale}.json`, 'utf8'));
    for (const member of figueiraTeam) {
      const draft = drafts[member.id];
      assert.equal(draft.reviewed, false);
      assert.equal((await team.applyTeamTranslation(member,locale,'v1',draft)).translated,true);
      const source = team.teamTranslationSegments(member);
      for (let i = 0; i < source.length; i++) {
        assert.deepEqual(draft.segments[i].text.match(/\d+/g) ?? [], source[i].text.match(/\d+/g) ?? [], `${member.id}/${locale}/${source[i].id}`);
      }
    }
  }
});

test('translates public biography only and preserves identity and contact fields', async () => {
  const member = { id:'person', name:'Person Name', role:'Consultora', bio:'Biografia pública.', profile_bio:['Primeiro.','Segundo.'], phone:'secret-phone', email:'secret@example.invalid', photo_url:'/private-path', aliases:['alias'] };
  const source = team.teamTranslationSegments(member);
  assert.doesNotMatch(JSON.stringify(source), /secret-phone|secret@example|private-path|alias/);
  const stored = { locale:'en', glossaryVersion:'v1', sourceHash:await translationSourceHash(source,'v1'), segments:source.map(({id,text})=>({id,text:`EN ${text}`})) };
  const result = await team.applyTeamTranslation(member,'en','v1',stored);
  assert.equal(result.translated,true);
  assert.equal(result.member.role,'EN Consultora');
  assert.equal(result.member.name,member.name);
  assert.equal(result.member.phone,member.phone);
  assert.equal(result.member.email,member.email);
  assert.deepEqual(result.member.aliases,member.aliases);
  assert.equal((await team.applyTeamTranslation({...member,bio:'Atualizado'},'en','v1',stored)).translated,false);
  assert.equal((await team.applyTeamTranslation(member,'fr','v1',stored)).translated,false);
});
