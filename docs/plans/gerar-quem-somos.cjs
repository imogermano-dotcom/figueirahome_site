/* eslint-disable @typescript-eslint/no-require-imports */
// Isolated preview generator; extracts public copy from a single known page.
const fs = require('node:fs');
const crypto = require('node:crypto');
const ts = require('typescript');
const file = 'src/app/quem-somos/page.tsx';
const input = fs.readFileSync(file, 'utf8');
const ast = ts.createSourceFile(file, input, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
const values = [];
function normalize(value) { return value.replace(/\\u([0-9a-f]{4})/gi, (_match, hex) => String.fromCharCode(parseInt(hex,16))).trim(); }
function add(value) { const text = normalize(value); if (text && !values.includes(text)) values.push(text); }
function walk(node) {
  if (ts.isJsxText(node)) add(node.text);
  if (ts.isJsxExpression(node) && node.expression && ts.isStringLiteral(node.expression)) add(node.expression.text);
  if (ts.isJsxAttribute(node) && node.name.getText(ast) === 'alt' && node.initializer && ts.isStringLiteral(node.initializer)) add(node.initializer.text);
  if (ts.isVariableDeclaration(node) && node.name.getText(ast) === 'principles' && node.initializer) {
    function collect(n) { if (ts.isStringLiteral(n)) add(n.text); ts.forEachChild(n, collect); }
    collect(node.initializer);
  }
  if (ts.isArrayLiteralExpression(node) && node.elements.length === 3 && node.elements.every((e) => ts.isArrayLiteralExpression(e) && e.elements.length === 2 && e.elements.every(ts.isStringLiteral))) {
    for (const entry of node.elements) add(entry.elements[1].text);
  }
  ts.forEachChild(node,walk);
}
walk(ast);
const source = values.map((text,index) => ({id:`text.${index}`,text}));
if (source.length < 20 || !values.some((v) => v.includes('AMI 7968'))) throw new Error('Unexpected page structure');
const sourceHash = crypto.createHash('sha256').update(input).digest('hex');
const locale = process.argv[2];
if (!['en','fr'].includes(locale) || process.argv.slice(3).some((v) => !['--execute','--recover'].includes(v)) || process.argv.length > 4) throw new Error('Usage: node gerar-quem-somos.cjs en|fr [--execute|--recover]');
console.log(`Public about page: ${source.length} segments, locale ${locale}`);
if (!process.argv.includes('--execute') && !process.argv.includes('--recover')) { console.log('Offline dry run.'); process.exit(0); }
async function main() {
  const target = `src/content/site-translations/quem-somos-${locale}.json`;
  if (fs.existsSync(target)) throw new Error('Candidate already exists');
  const compile = (s) => ts.transpileModule(s, { compilerOptions:{ module:ts.ModuleKind.ESNext, target:ts.ScriptTarget.ES2022 } }).outputText;
  const url = (s) => `data:text/javascript;base64,${Buffer.from(s).toString('base64')}`;
  const read = (name) => fs.readFileSync(`src/lib/${name}.ts`,'utf8');
  const contract = url(compile(read('translation-contract')));
  const cost = url(compile(read('translation-cost')));
  const budget = url(compile(read('translation-budget')).replace('./translation-cost',cost));
  let result;
  if (process.argv.includes('--recover')) {
    const previous = JSON.parse(fs.readFileSync(`.translation-work/site/quem-somos-${locale}-rejected.json`, 'utf8'));
    const { validateTranslationOutput } = await import(contract);
    if (previous.locale !== locale || previous.sourceSha256 !== sourceHash || !Array.isArray(previous.source) || previous.source.length !== source.length || previous.source.some((item,index) => item.id !== source[index].id || normalize(item.text) !== source[index].text)) throw new Error('Source changed');
    const segments = validateTranslationOutput(source, previous.segments, 'end_turn');
    if (!segments) throw new Error('Invalid translation output: segment validation failed');
    result = { kind:'translated', segments };
  } else {
    if (process.env.TRANSLATION_LOCAL_TEST_BUDGET !== '1' || !process.env.ANTHROPIC_API_KEY) throw new Error('Test ledger and API key required');
    const provider = url(compile(read('translation-provider')).replace('import "server-only";','').replace('./translation-budget',budget).replace('./translation-contract',contract));
    const { translatePublicSegments } = await import(provider);
    const local = await require('./orcamento-local.cjs').openLocalTestBudget();
    try { result = await translatePublicSegments(local.client,'test',locale,'site',source,process.env.ANTHROPIC_API_KEY); }
    finally { await local.close(); }
  }
  if (result.kind !== 'translated') throw new Error('Budget unavailable');
  const changed = source.filter((item,index) => JSON.stringify(item.text.match(/\d+/g) || []) !== JSON.stringify(result.segments[index].text.match(/\d+/g) || [])).map((item) => item.id);
  if (changed.length) {
    fs.mkdirSync('.translation-work/site', { recursive:true });
    const rejected = `.translation-work/site/quem-somos-${locale}-rejected.json`;
    fs.writeFileSync(rejected,JSON.stringify({locale,sourceSha256:sourceHash,reviewed:false,changed,source,segments:result.segments},null,2)+'\n',{flag:'wx'});
    throw new Error('Numbers changed in translation');
  }
  if (crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex') !== sourceHash) throw new Error('Source changed');
  fs.writeFileSync(target,JSON.stringify({locale,sourceSha256:sourceHash,reviewed:false,source,segments:result.segments},null,2)+'\n',{flag:'wx'});
  console.log('Draft saved for review.');
}
main().catch((error) => {
  const safe = new Set(['Numbers changed in translation', 'Budget unavailable', 'Source changed', 'Translation provider request failed; reservation remains pending', 'Could not reserve translation budget', 'Could not settle translation budget', 'Invalid translation output: incomplete response', 'Invalid translation output: missing content', 'Invalid translation output: malformed JSON', 'Invalid translation output: segment validation failed']);
  console.error(safe.has(error?.message) ? error.message : 'Generation stopped. Check ledger and source before retrying.');
  process.exitCode = 1;
});
