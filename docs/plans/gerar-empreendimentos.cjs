/* eslint-disable @typescript-eslint/no-require-imports */
// Test-only generator for one public page. It never provisions a ledger.
const fs = require('node:fs');
const crypto = require('node:crypto');
const ts = require('typescript');
const file = 'src/app/empreendimentos/page.tsx';
const text = fs.readFileSync(file, 'utf8');
const ast = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
const segments = [];
function visit(node) {
  if (ts.isJsxText(node) && node.text.trim()) segments.push({ id:`text.${segments.length}`, text:node.text.trim() });
  ts.forEachChild(node, visit);
}
visit(ast);
if (segments.length !== 2 || segments[0].text !== 'Empreendimentos') throw new Error('Page structure changed; review before generating');
const hash = crypto.createHash('sha256').update(text).digest('hex');
const locale = process.argv[2];
if (!['en','fr'].includes(locale) || process.argv.slice(3).some((arg) => arg !== '--execute') || process.argv.length > 4) throw new Error('Usage: node gerar-empreendimentos.cjs en|fr [--execute]');
console.log(`Public page: ${segments.length} segments, locale ${locale}`);
if (!process.argv.includes('--execute')) { console.log('Offline dry run.'); process.exit(0); }
async function main() {
  if (process.env.TRANSLATION_LOCAL_TEST_BUDGET !== '1' || !process.env.ANTHROPIC_API_KEY) throw new Error('Test ledger and API key required');
  const dir = 'src/content/site-translations';
  const target = `${dir}/empreendimentos-${locale}.json`;
  if (fs.existsSync(target)) throw new Error('Candidate already exists');
  fs.mkdirSync(dir, { recursive:true });
  const compile = (s) => ts.transpileModule(s, { compilerOptions:{ module:ts.ModuleKind.ESNext, target:ts.ScriptTarget.ES2022 } }).outputText;
  const url = (s) => `data:text/javascript;base64,${Buffer.from(s).toString('base64')}`;
  const read = (name) => fs.readFileSync(`src/lib/${name}.ts`,'utf8');
  const contract = url(compile(read('translation-contract')));
  const cost = url(compile(read('translation-cost')));
  const budget = url(compile(read('translation-budget')).replace('./translation-cost',cost));
  const provider = url(compile(read('translation-provider')).replace('import "server-only";','').replace('./translation-budget',budget).replace('./translation-contract',contract));
  const { translatePublicSegments } = await import(provider);
  const local = await require('./orcamento-local.cjs').openLocalTestBudget();
  let result;
  try { result = await translatePublicSegments(local.client, 'test', locale, 'site', segments, process.env.ANTHROPIC_API_KEY); }
  finally { await local.close(); }
  if (result.kind !== 'translated') throw new Error('Budget unavailable');
  if (crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex') !== hash) throw new Error('Source changed');
  fs.writeFileSync(target, JSON.stringify({ locale, sourceSha256:hash, reviewed:false, segments:result.segments },null,2)+'\n',{flag:'wx'});
  console.log('Draft saved for review.');
}
main().catch(() => { console.error('Generation stopped. Check ledger and source before retrying.'); process.exitCode = 1; });
