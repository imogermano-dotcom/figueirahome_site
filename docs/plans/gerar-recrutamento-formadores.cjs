/* eslint-disable @typescript-eslint/no-require-imports */
// Local preview only: translates the 8 public trainer bios of the recruitment page.
// Dry-run by default; --execute needs the local test ledger. Draft stays reviewed:false.
const crypto = require('node:crypto');
const fs = require('node:fs');
const ts = require('typescript');

const sourceFile = '.tmp-i18n-prototype/src/components/recruitment/trainers.tsx';
const read = name => fs.readFileSync(`src/lib/${name}.ts`, 'utf8');
const compile = source => ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const url = source => `data:text/javascript;base64,${Buffer.from(source).toString('base64')}`;
const digits = text => JSON.stringify(text.match(/\d+/g) || []);

function extractBios(source) {
  const ast = ts.createSourceFile('trainers.tsx', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  if (ast.parseDiagnostics.length) throw new Error('Invalid TSX source');
  const segments = [];
  ast.forEachChild(function visit(node) {
    if (ts.isVariableDeclaration(node) && node.name.getText(ast) === 'TRAINERS') {
      let init = node.initializer;
      if (init && ts.isAsExpression(init)) init = init.expression;
      init.elements.forEach((row, index) => {
        const bio = row.properties.find(p => p.name && p.name.getText(ast) === 'bio');
        if (!bio || !ts.isStringLiteral(bio.initializer) || !bio.initializer.text.trim()) throw new Error(`Unexpected trainer: ${index}`);
        segments.push({ id: `formador.${index}`, text: bio.initializer.text });
      });
    }
    ts.forEachChild(node, visit);
  });
  if (segments.length !== 8) throw new Error('Trainer source changed');
  return { segments, sourceSha256: crypto.createHash('sha256').update(JSON.stringify(segments)).digest('hex') };
}

async function main() {
  const [locale, flag] = process.argv.slice(2);
  if (!['en', 'fr'].includes(locale) || (flag && flag !== '--execute')) throw new Error('Usage: en|fr [--execute]');
  const data = extractBios(fs.readFileSync(sourceFile, 'utf8'));
  console.log(`${locale}: ${data.segments.length} bios, ${data.segments.reduce((n, s) => n + s.text.length, 0)} chars; draft requires review.`);
  if (flag !== '--execute') return;
  if (process.env.TRANSLATION_LOCAL_TEST_BUDGET !== '1' || !process.env.ANTHROPIC_API_KEY) throw new Error('Local test ledger required');
  const output = `src/content/site-translations/recrutamento-formadores-${locale}.json`;
  const dir = '.translation-work/site';
  fs.mkdirSync(dir, { recursive: true });
  const rejected = `${dir}/recrutamento-formadores-${locale}-rejected.json`;
  if (fs.existsSync(output) || fs.existsSync(rejected)) throw new Error('Existing candidate requires review');
  const fd = fs.openSync(`${dir}/recrutamento-formadores.lock`, 'wx');
  try {
    const contract = url(compile(read('translation-contract')));
    const cost = url(compile(read('translation-cost')));
    const budget = url(compile(read('translation-budget')).replace('./translation-cost', cost));
    const provider = url(compile(read('translation-provider')).replace('import "server-only";', '').replace('./translation-budget', budget).replace('./translation-contract', contract));
    const { translatePublicSegments } = await import(provider);
    const local = await require('./orcamento-local.cjs').openLocalTestBudget();
    let result;
    try { result = await translatePublicSegments(local.client, 'test', locale, 'site', data.segments, process.env.ANTHROPIC_API_KEY); }
    finally { await local.close(); }
    if (result.kind !== 'translated') throw new Error('Budget unavailable');
    const invalid = data.segments.filter((s, i) => digits(s.text) !== digits(result.segments[i].text)).map(s => s.id);
    if (invalid.length) {
      fs.writeFileSync(rejected, JSON.stringify({ locale, sourceSha256: data.sourceSha256, segments: result.segments, invalid }, null, 2) + '\n', { flag: 'wx' });
      throw new Error('Numbers require review');
    }
    if (extractBios(fs.readFileSync(sourceFile, 'utf8')).sourceSha256 !== data.sourceSha256) throw new Error('Source changed');
    fs.writeFileSync(output, JSON.stringify({ locale, sourceSha256: data.sourceSha256, segments: result.segments, reviewed: false }, null, 2) + '\n', { flag: 'wx' });
    console.log('Draft saved; not integrated or published.');
  } finally { fs.closeSync(fd); fs.unlinkSync(`${dir}/recrutamento-formadores.lock`); }
}
main().catch(error => { console.error(['Budget unavailable', 'Numbers require review', 'Source changed', 'Usage: en|fr [--execute]', 'Existing candidate requires review'].includes(error.message) ? error.message : 'Stopped: inspect the budget ledger and any rejected file.'); process.exitCode = 1; });
