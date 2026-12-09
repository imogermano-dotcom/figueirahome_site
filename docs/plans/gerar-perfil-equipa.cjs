/* eslint-disable @typescript-eslint/no-require-imports */
// Offline dry run by default. Public profile text only; never send contact fields.
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const compile = (s) => ts.transpileModule(s, { compilerOptions:{ module:ts.ModuleKind.ESNext, target:ts.ScriptTarget.ES2022 } }).outputText;
const url = (s) => `data:text/javascript;base64,${Buffer.from(s).toString('base64')}`;
async function modules() {
  const read = (name) => fs.readFileSync(`src/lib/${name}.ts`,'utf8');
  const contract = url(compile(read('translation-contract')));
  const cost = url(compile(read('translation-cost')));
  const batches = url(compile(read('translation-batches')).replace('./translation-contract',contract));
  const budget = url(compile(read('translation-budget')).replace('./translation-cost',cost));
  const provider = url(compile(read('translation-provider')).replace('import "server-only";','').replace('./translation-budget',budget).replace('./translation-contract',contract));
  const team = url(compile(read('translation-team')).replace('./translation-contract',contract));
  const generator = url(compile(read('translation-team-generator')).replace('import "server-only";','').replace('./translation-batches"',`${batches}"`).replace('./translation-contract"',`${contract}"`).replace('./translation-team"',`${team}"`).replace('./translation-provider"',`${provider}"`));
  return { ...(await import(contract)), ...(await import(batches)), ...(await import(team)), ...(await import(generator)) };
}

async function main() {
  const args = process.argv.slice(2);
  const get = (prefix) => args.find((value) => value.startsWith(prefix))?.slice(prefix.length);
  const id = get('--member='); const locale = get('--locale='); const scope = get('--scope=');
  if (!id || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || !['en','fr'].includes(locale) || !['test','production'].includes(scope) ||
      args.some((value) => !/^--(?:member=[a-z0-9]+(?:-[a-z0-9]+)*|locale=(?:en|fr)|scope=(?:test|production)|execute)$/.test(value)) ||
      new Set(args.map((value) => value.split('=')[0])).size !== args.length) throw new Error('Invalid arguments');
  const getMember = () => {
    const sourcePath = require.resolve(path.resolve('src/lib/team.ts'));
    delete require.cache[sourcePath];
    const matches = require(sourcePath).figueiraTeam.filter((member) => member.id === id);
    if (matches.length !== 1) throw new Error('Unknown team member');
    return matches[0];
  };
  const member = getMember();
  const { translationSourceHash, splitTranslationBatches, teamTranslationSegments, applyTeamTranslation, generateTeamTranslation } = await modules();
  const segments = teamTranslationSegments(member);
  console.log(`${id}/${locale}: ${segments.length} segments, ${splitTranslationBatches(segments,30,6000).length} batches, scope ${scope}`);
  if (!args.includes('--execute')) { console.log('Offline dry run; no API or database requests.'); return; }
  const databaseUrl = process.env.TRANSLATION_DATABASE_URL; const databaseKey = process.env.TRANSLATION_DATABASE_KEY; const apiKey = process.env.ANTHROPIC_API_KEY;
  const localTest = process.env.TRANSLATION_LOCAL_TEST_BUDGET === '1';
  if (!apiKey || (localTest && scope !== 'test') || (!localTest && (!databaseUrl || !databaseKey?.startsWith('sb_secret_')))) throw new Error('Explicit translation database and API configuration required');
  if (!localTest) {
    const parsed = new URL(databaseUrl);
    if (parsed.protocol !== 'https:' || parsed.username || parsed.password || parsed.pathname !== '/' || parsed.search || parsed.hash) throw new Error('Invalid translation database URL');
  }
  const work = `.translation-work/team/${locale}`;
  fs.mkdirSync(work,{recursive:true});
  const lock = `${work}/generation.lock`;
  const descriptor = fs.openSync(lock,'wx');
  try {
    const destination = `src/content/team-translations/${locale}.json`;
    const originalDictionary = fs.readFileSync(destination,'utf8');
    const entries = JSON.parse(originalDictionary);
    if (!entries || typeof entries !== 'object' || Array.isArray(entries) || Object.hasOwn(entries,id)) throw new Error('Profile artifact already exists');
    const sourceHash = await translationSourceHash(segments,'v1');
    const checkpointFile = `${work}/${id}.json`; const temporaryCheckpoint = `${checkpointFile}.tmp`;
    if (fs.existsSync(temporaryCheckpoint)) throw new Error('Incomplete local checkpoint requires review');
    const previous = fs.existsSync(checkpointFile) ? JSON.parse(fs.readFileSync(checkpointFile,'utf8')) : { sourceHash,locale,scope,glossaryVersion:'v1',segments:[] };
    if (previous.sourceHash !== sourceHash || previous.locale !== locale || previous.scope !== scope || previous.glossaryVersion !== 'v1' || !Array.isArray(previous.segments)) throw new Error('Profile checkpoint does not match source');
    const local = localTest ? await require('./orcamento-local.cjs').openLocalTestBudget() : null;
    const client = local ? local.client : require('@supabase/supabase-js').createClient(databaseUrl,databaseKey,{auth:{persistSession:false,autoRefreshToken:false}});
    let result;
    try { result = await generateTeamTranslation(client,scope,locale,'v1',member,apiKey,{ ...previous, onProgress:async (saved) => {
      fs.writeFileSync(temporaryCheckpoint,JSON.stringify({sourceHash,locale,scope,glossaryVersion:'v1',segments:saved})+'\n',{flag:'wx'});
      fs.renameSync(temporaryCheckpoint,checkpointFile);
    } }); } finally { if (local) await local.close(); }
    if (result.kind !== 'complete') throw new Error('Budget unavailable');
    if (!(await applyTeamTranslation(getMember(),locale,'v1',result.translation)).translated) throw new Error('Profile changed');
    const temp = `${destination}.tmp`;
    fs.writeFileSync(temp,JSON.stringify({ ...entries, [id]:{ ...result.translation, reviewed:false } },null,2)+'\n',{flag:'wx'});
    if (fs.readFileSync(destination,'utf8') !== originalDictionary) throw new Error('Team dictionary changed during generation');
    fs.renameSync(temp,destination);
    if (fs.existsSync(checkpointFile)) fs.unlinkSync(checkpointFile);
    console.log('Profile candidate saved for review; no publication performed.');
  } finally { fs.closeSync(descriptor); fs.unlinkSync(lock); }
}
main().catch(() => { console.error('Translation generation stopped. Check configuration, source, budget, pending reservations and partial local files before retrying.'); process.exitCode=1; });
