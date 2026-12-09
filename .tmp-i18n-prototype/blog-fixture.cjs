// Temporary, clearly marked fixture for local HTTP verification only.
const fs = require('node:fs');
const ts = require('typescript');
const slug = 'tudo-o-que-voce-precisa-saber-sobre-herancas-em-portugal';
const manifest = 'src/content/blog-translations/en/manifest.json';
const indexFile = 'src/content/blog-translations/en/index.json';
const artifact = `src/content/blog-translations/en/${slug}.json`;
const compile = (s) => ts.transpileModule(s, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const url = (s) => `data:text/javascript;base64,${Buffer.from(s).toString('base64')}`;
async function main() {
  if (process.argv[2] === 'remove') {
    const current = JSON.parse(fs.readFileSync(artifact, 'utf8'));
    const index = JSON.parse(fs.readFileSync(indexFile, 'utf8'));
    if (current.fixture !== 'LOCAL_TEST_ONLY' || index[slug]?.fixture !== 'LOCAL_TEST_ONLY' || Object.keys(index).length !== 1 || fs.readFileSync(manifest, 'utf8') !== JSON.stringify([slug]) + '\n') throw new Error('Unexpected fixture state');
    fs.unlinkSync(artifact);
    fs.writeFileSync(manifest, '[]\n');
    fs.writeFileSync(indexFile, '{}\n');
    return;
  }
  if (process.argv[2] !== 'create' || fs.existsSync(artifact) || fs.readFileSync(manifest, 'utf8') !== '[]\n' || fs.readFileSync(indexFile, 'utf8') !== '{}\n') throw new Error('Unexpected fixture state');
  const contractUrl = url(compile(fs.readFileSync('src/lib/translation-contract.ts', 'utf8')));
  const blogUrl = url(compile(fs.readFileSync('src/lib/translation-blog.ts', 'utf8')).replace('./translation-contract', contractUrl));
  const { translationSourceHash } = await import(contractUrl);
  const { blogTranslationSegments, prepareBlogMetadataArtifact } = await import(blogUrl);
  const post = JSON.parse(fs.readFileSync(`src/content/blog/posts/${slug}.json`, 'utf8'));
  const source = blogTranslationSegments(post);
  const segments = source.map(({ id, text }) => ({ id, text: `LOCAL TEST ${text}` }));
  const candidate = { fixture:'LOCAL_TEST_ONLY', locale:'en', glossaryVersion:'v1', sourceHash:await translationSourceHash(source, 'v1'), segments };
  const meta = await prepareBlogMetadataArtifact(post, candidate);
  if (!meta) throw new Error('Cannot prepare metadata fixture');
  fs.writeFileSync(artifact, JSON.stringify(candidate) + '\n', { flag:'wx' });
  fs.writeFileSync(indexFile, JSON.stringify({ [slug]: { ...meta, fixture:'LOCAL_TEST_ONLY' } }) + '\n');
  fs.writeFileSync(manifest, JSON.stringify([slug]) + '\n');
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
