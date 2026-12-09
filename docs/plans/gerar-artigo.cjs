/* eslint-disable @typescript-eslint/no-require-imports */
// Internal operator tool. No network unless --execute is explicitly supplied.
const fs = require('node:fs');
const ts = require('typescript');
const compile = (s) => ts.transpileModule(s, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const url = (s) => `data:text/javascript;base64,${Buffer.from(s).toString('base64')}`;
async function modules() {
  const read = (name) => fs.readFileSync(`src/lib/${name}.ts`, 'utf8');
  const contract = url(compile(read('translation-contract')));
  const cost = url(compile(read('translation-cost')));
  const batches = url(compile(read('translation-batches')).replace('./translation-contract', contract));
  const budget = url(compile(read('translation-budget')).replace('./translation-cost', cost));
  const provider = url(compile(read('translation-provider')).replace('import "server-only";', '').replace('./translation-budget', budget).replace('./translation-contract', contract));
  const blog = url(compile(read('translation-blog')).replace('./translation-contract', contract));
  const generator = url(compile(read('translation-blog-generator')).replace('import "server-only";', '').replace('./translation-blog"', `${blog}"`).replace('./translation-batches"', `${batches}"`).replace('./translation-contract"', `${contract}"`).replace('./translation-provider"', `${provider}"`));
  return { ...(await import(contract)), ...(await import(batches)), ...(await import(blog)), ...(await import(generator)) };
}

async function main() {
  const args = process.argv.slice(2);
  const get = (prefix) => args.find((value) => value.startsWith(prefix))?.slice(prefix.length);
  const slug = get('--slug=');
  const locale = get('--locale=');
  const scope = get('--scope=');
  const execute = args.includes('--execute');
  if (!slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || !['en','fr'].includes(locale) || !['test','production'].includes(scope) ||
      args.some((value) => !/^--(?:slug=[a-z0-9]+(?:-[a-z0-9]+)*|locale=(?:en|fr)|scope=(?:test|production)|execute)$/.test(value)) ||
      new Set(args.map((value) => value.split('=')[0])).size !== args.length) throw new Error('Invalid arguments');
  const getSource = () => {
    const index = JSON.parse(fs.readFileSync('src/content/blog/index.json', 'utf8'));
    const entries = index.filter((item) => item.slug === slug);
    if (entries.length !== 1) throw new Error('Article not in source index');
    const post = JSON.parse(fs.readFileSync(`src/content/blog/posts/${slug}.json`, 'utf8'));
    if (post.slug !== slug) throw new Error('Invalid article');
    return { post, meta:entries[0] };
  };
  const source = getSource();
  const { translationSourceHash, splitTranslationBatches, blogTranslationSegments, blogMetadataSegments, generateBlogTranslation, prepareBlogArtifact, prepareBlogMetadataArtifact } = await modules();
  if (await translationSourceHash(blogMetadataSegments(source.meta), 'v1') !== await translationSourceHash(blogMetadataSegments(source.post), 'v1')) throw new Error('Source index differs from article');
  console.log(`${slug}/${locale}: ${blogTranslationSegments(source.post).length} segments, ${splitTranslationBatches(blogTranslationSegments(source.post), 30, 6000).length} batches, scope ${scope}`);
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
  const directory = `src/content/blog-translations/${locale}`;
  const work = `.translation-work/blog/${locale}`;
  fs.mkdirSync(work, { recursive:true });
  const lock = `${work}/generation.lock`;
  const descriptor = fs.openSync(lock, 'wx');
  try {
    const manifestFile = `${directory}/manifest.json`;
    const indexFile = `${directory}/index.json`;
    const destination = `${directory}/${slug}.json`;
    const originalManifest = fs.readFileSync(manifestFile, 'utf8');
    const originalIndex = fs.readFileSync(indexFile, 'utf8');
    const manifest = JSON.parse(originalManifest);
    const index = JSON.parse(originalIndex);
    if (!Array.isArray(manifest) || !manifest.every((item) => typeof item === 'string') || new Set(manifest).size !== manifest.length ||
        !index || typeof index !== 'object' || Array.isArray(index) || Object.keys(index).length !== manifest.length ||
        manifest.some((item) => !Object.hasOwn(index, item)) || manifest.includes(slug) || fs.existsSync(destination)) throw new Error('Artifact state requires review');
    const sourceHash = await translationSourceHash(blogTranslationSegments(source.post), 'v1');
    const checkpointFile = `${work}/${slug}.json`;
    const temporaryCheckpoint = `${checkpointFile}.tmp`;
    if (fs.existsSync(temporaryCheckpoint)) throw new Error('Incomplete local checkpoint requires review');
    const previous = fs.existsSync(checkpointFile) ? JSON.parse(fs.readFileSync(checkpointFile, 'utf8')) : { sourceHash, locale, scope, glossaryVersion:'v1', segments:[] };
    if (previous.sourceHash !== sourceHash || previous.locale !== locale || previous.scope !== scope || previous.glossaryVersion !== 'v1' || !Array.isArray(previous.segments)) throw new Error('Checkpoint does not match current source');
    const local = localTest ? await require('./orcamento-local.cjs').openLocalTestBudget() : null;
    const client = local ? local.client : require('@supabase/supabase-js').createClient(databaseUrl, databaseKey, { auth:{ persistSession:false, autoRefreshToken:false } });
    let result;
    try { result = await generateBlogTranslation(client, scope, locale, 'v1', source.post, apiKey, {
      ...previous,
      onProgress:async (segments) => {
        fs.writeFileSync(temporaryCheckpoint, JSON.stringify({ sourceHash, locale, scope, glossaryVersion:'v1', segments }) + '\n', { flag:'wx' });
        fs.renameSync(temporaryCheckpoint, checkpointFile);
      },
    }); } finally { if (local) await local.close(); }
    if (result.kind !== 'complete') throw new Error('Budget unavailable');
    const current = getSource();
    const artifact = await prepareBlogArtifact(current.post, result);
    const meta = await prepareBlogMetadataArtifact(current.post, result);
    if (!artifact || !meta || await translationSourceHash(blogMetadataSegments(current.meta), 'v1') !== meta.sourceHash) throw new Error('Source changed; candidate was not saved');
    if (fs.readFileSync(manifestFile, 'utf8') !== originalManifest || fs.readFileSync(indexFile, 'utf8') !== originalIndex) throw new Error('Blog dictionary changed during generation');
    // Publish manifest last so a partial write never exposes an incomplete artifact.
    fs.writeFileSync(destination, JSON.stringify(artifact, null, 2) + '\n', { flag:'wx' });
    fs.writeFileSync(`${indexFile}.tmp`, JSON.stringify({ ...index, [slug]:meta }, null, 2) + '\n', { flag:'wx' });
    fs.renameSync(`${indexFile}.tmp`, indexFile);
    fs.writeFileSync(`${manifestFile}.tmp`, JSON.stringify([...manifest, slug].sort(), null, 2) + '\n', { flag:'wx' });
    fs.renameSync(`${manifestFile}.tmp`, manifestFile);
    if (fs.existsSync(checkpointFile)) fs.unlinkSync(checkpointFile);
    console.log('Article candidate saved; no publication performed.');
  } finally { fs.closeSync(descriptor); fs.unlinkSync(lock); }
}
main().catch((error) => {
  const safe = /^Invalid translation output: (incomplete response|missing content|malformed JSON|segment validation failed)$/.test(error?.message);
  console.error(safe ? error.message : 'Translation generation stopped. Check configuration, source, budget, pending reservations and any partial local files before retrying.');
  process.exitCode = 1;
});
