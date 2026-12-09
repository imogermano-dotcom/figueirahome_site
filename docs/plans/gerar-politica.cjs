/* eslint-disable @typescript-eslint/no-require-imports */
// Internal operator tool. Default is offline --dry-run; no migration or budget is provisioned.
const fs = require('node:fs');
const ts = require('typescript');
const { extractLegalSource } = require('./extrair-politicas.cjs');

const compile = (s) => ts.transpileModule(s, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const url = (s) => `data:text/javascript;base64,${Buffer.from(s).toString('base64')}`;
async function modules() {
  const read = (name) => fs.readFileSync(`src/lib/${name}.ts`, 'utf8');
  const contract = url(compile(read('translation-contract')));
  const cost = url(compile(read('translation-cost')));
  const batches = url(compile(read('translation-batches')).replace('./translation-contract', contract));
  const budget = url(compile(read('translation-budget')).replace('./translation-cost', cost));
  const provider = url(compile(read('translation-provider')).replace('import "server-only";', '').replace('./translation-budget', budget).replace('./translation-contract', contract));
  const generator = url(compile(read('translation-legal-generator')).replace('import "server-only";', '').replace('./translation-batches', batches).replace('./translation-contract', contract).replace('./translation-provider', provider));
  return { ...(await import(contract)), ...(await import(batches)), ...(await import(generator)) };
}

async function main() {
  const args = process.argv.slice(2);
  const get = (prefix) => args.find((value) => value.startsWith(prefix))?.slice(prefix.length);
  const document = get('--document=');
  const locale = get('--locale=');
  const scope = get('--scope=');
  const execute = args.includes('--execute');
  if (!['privacy','cookies'].includes(document) || !['en','fr'].includes(locale) || !['test','production'].includes(scope) ||
      args.some((value) => !/^--(?:document=(?:privacy|cookies)|locale=(?:en|fr)|scope=(?:test|production)|execute)$/.test(value)) ||
      new Set(args.map((value) => value.split('=')[0])).size !== args.length) {
    throw new Error('Use --document=privacy|cookies --locale=en|fr --scope=test|production [--execute]');
  }
  const source = extractLegalSource(document, 'translation-preview');
  const snapshot = JSON.parse(fs.readFileSync(`src/content/legal/sources/${document}.json`, 'utf8'));
  if (JSON.stringify(source) !== JSON.stringify(snapshot)) throw new Error('Legal snapshot is stale; regenerate and review before proceeding');
  const { translationSourceHash, splitTranslationBatches, generateLegalTranslation, reconstructLegalTranslation } = await modules();
  const batches = splitTranslationBatches(source.segments, 20, 6000);
  console.log(`${document}/${locale}: ${source.segments.length} segments, ${batches.length} batches, scope ${scope}`);
  if (!execute) { console.log('Offline dry run; no API or database requests.'); return; }
  const databaseUrl = process.env.TRANSLATION_DATABASE_URL;
  const databaseKey = process.env.TRANSLATION_DATABASE_KEY;
  const apiKey = process.env.ANTHROPIC_API_KEY;
  const localTest = process.env.TRANSLATION_LOCAL_TEST_BUDGET === '1';
  if (!apiKey || (localTest && scope !== 'test') || (!localTest && (!databaseUrl || !databaseKey?.startsWith('sb_secret_')))) throw new Error('Explicit translation database and API configuration required');
  if (!localTest) {
    const parsed = new URL(databaseUrl);
    if (parsed.protocol !== 'https:' || parsed.username || parsed.password || parsed.pathname !== '/' || parsed.search || parsed.hash) throw new Error('Invalid translation database URL');
  }
  const destination = `src/content/legal/translations/${document}-${locale}.json`;
  const work = '.translation-work/legal';
  fs.mkdirSync(work, { recursive:true });
  const lock = `${work}/${document}-${locale}.lock`;
  const descriptor = fs.openSync(lock, 'wx');
  try {
    const existing = JSON.parse(fs.readFileSync(destination, 'utf8'));
    if (existing.status !== 'missing' || Object.keys(existing).length !== 1) throw new Error('Artifact already exists; do not overwrite');
    const textHash = await translationSourceHash(source.segments, 'v1');
    const checkpointFile = `${work}/${document}-${locale}.json`;
    const temporaryCheckpoint = `${checkpointFile}.tmp`;
    if (fs.existsSync(temporaryCheckpoint)) throw new Error('Incomplete local checkpoint requires review');
    const previous = fs.existsSync(checkpointFile) ? JSON.parse(fs.readFileSync(checkpointFile, 'utf8')) : { sourceHash:source.hash, textHash, locale, scope, glossaryVersion:'v1', segments:[] };
    if (previous.sourceHash !== source.hash || previous.textHash !== textHash || previous.locale !== locale || previous.scope !== scope || previous.glossaryVersion !== 'v1' || !Array.isArray(previous.segments)) throw new Error('Checkpoint does not match current source');
    const local = localTest ? await require('./orcamento-local.cjs').openLocalTestBudget() : null;
    const client = local ? local.client : require('@supabase/supabase-js').createClient(databaseUrl, databaseKey, { auth:{ persistSession:false, autoRefreshToken:false } });
    let candidate;
    try { candidate = await generateLegalTranslation(client, scope, locale, 'v1', source, apiKey, {
      ...previous,
      onProgress:async (segments) => {
        fs.writeFileSync(temporaryCheckpoint, JSON.stringify({ sourceHash:source.hash, textHash, locale, scope, glossaryVersion:'v1', segments }) + '\n', { flag:'wx' });
        fs.renameSync(temporaryCheckpoint, checkpointFile);
      },
    }); } finally { if (local) await local.close(); }
    if (candidate.kind === 'budget_unavailable') throw new Error('Budget unavailable; no further calls were made');
    const current = extractLegalSource(document, 'translation-preview');
    if (source.hash !== current.hash || !await reconstructLegalTranslation(current, candidate, locale, 'v1')) throw new Error('Source changed or output failed validation; candidate was not saved');
    const temporary = `${destination}.tmp`;
    fs.writeFileSync(temporary, JSON.stringify({ status:'candidate', reviewed:false, candidate }, null, 2) + '\n', { flag:'wx' });
    const beforeReplace = JSON.parse(fs.readFileSync(destination, 'utf8'));
    if (beforeReplace.status !== 'missing' || Object.keys(beforeReplace).length !== 1) throw new Error('Artifact changed while translating');
    fs.renameSync(temporary, destination);
    if (fs.existsSync(checkpointFile)) fs.unlinkSync(checkpointFile);
    console.log('Candidate saved for review; no publication performed.');
  } finally { fs.closeSync(descriptor); fs.unlinkSync(lock); }
}
main().catch((error) => {
  const known = new Set(['Invalid translation output', 'Invalid legal translation markers', 'Invalid legal translation', 'Budget unavailable; no further calls were made', 'Translation provider request failed; reservation remains pending', 'Invalid provider usage; reservation remains pending', 'Could not reserve translation budget', 'Could not settle translation budget']);
  console.error(known.has(error?.message) || /^Invalid translation output: (incomplete response|missing content|malformed JSON|segment validation failed)$/.test(error?.message) ? error.message : 'Translation generation stopped. Check configuration, source, budget and pending reservations before retrying.');
  process.exitCode = 1;
});
