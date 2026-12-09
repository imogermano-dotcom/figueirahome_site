// Temporary local test artifact, never production content.
const fs = require('node:fs');
const ts = require('typescript');
const file = 'src/content/team-translations/en.json';
const compile = (s) => ts.transpileModule(s, { compilerOptions:{ module:ts.ModuleKind.ESNext, target:ts.ScriptTarget.ES2022 } }).outputText;
const url = (s) => `data:text/javascript;base64,${Buffer.from(s).toString('base64')}`;
async function main() {
  if (process.argv[2] === 'remove') {
    const data = JSON.parse(fs.readFileSync(file,'utf8'));
    if (data['miguel-germano']?.fixture !== 'LOCAL_TEST_ONLY' || Object.keys(data).length !== 1) throw new Error('Unexpected team fixture');
    fs.writeFileSync(file, '{}\n'); return;
  }
  if (process.argv[2] !== 'create' || fs.readFileSync(file,'utf8') !== '{}\n') throw new Error('Unexpected team fixture');
  const contract = url(compile(fs.readFileSync('src/lib/translation-contract.ts','utf8')));
  const team = url(compile(fs.readFileSync('src/lib/translation-team.ts','utf8')).replace('./translation-contract',contract));
  const { translationSourceHash } = await import(contract);
  const { teamTranslationSegments } = await import(team);
  const { figueiraTeam } = require('./src/lib/team.ts');
  const member = figueiraTeam.find((item) => item.id === 'miguel-germano');
  const source = teamTranslationSegments(member);
  const artifact = { fixture:'LOCAL_TEST_ONLY', reviewed:false, locale:'en', glossaryVersion:'v1', sourceHash:await translationSourceHash(source,'v1'), segments:source.map(({id,text})=>({id,text:`LOCAL TEST ${text}`})) };
  fs.writeFileSync(file, JSON.stringify({ [member.id]:artifact }) + '\n');
}
main().catch((error) => { console.error(error); process.exitCode=1; });
