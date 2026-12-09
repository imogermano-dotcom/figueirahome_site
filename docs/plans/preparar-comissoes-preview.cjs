/* eslint-disable @typescript-eslint/no-require-imports */
// Preserve the Portuguese commercial terms verbatim in the incomplete preview.
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const { extract } = require('./extrair-recrutamento-dados.cjs');
const inline = require('./extrair-servicos-inline.cjs');
process.chdir(path.resolve(__dirname, '../..'));
const source = fs.readFileSync('src/app/recrutamento/page.tsx', 'utf8');
for (const file of ['components/recruitment/income-simulator.tsx', 'lib/recruitment-sim.ts']) {
  const original = fs.readFileSync(`src/${file}`, 'utf8').replace(/\r\n/g, '\n');
  const preview = fs.readFileSync(`.tmp-i18n-prototype/src/${file}`, 'utf8').replace(/\r\n/g, '\n');
  if (original !== preview) throw new Error(`Income simulator source mismatch: ${file}`);
}
const ast = ts.createSourceFile('recrutamento.tsx', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
if (ast.parseDiagnostics.length) throw new Error('Invalid recruitment source');
let tiers, note, headers;
function visit(node) {
  if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.name.text === 'commissionTiers') {
    if (tiers || !node.initializer || !ts.isArrayLiteralExpression(node.initializer)) throw new Error('Invalid commission tiers');
    tiers = node.initializer.elements.map(row => {
      if (!ts.isArrayLiteralExpression(row) || row.elements.length !== 4 || !row.elements.every(ts.isStringLiteral)) throw new Error('Invalid commission row');
      return row.elements.map(cell => cell.text);
    });
  }
  if (ts.isJsxElement(node) && node.openingElement.tagName.getText(ast) === 'table' && node.getText(ast).includes('commissionTiers.map')) {
    if (headers) throw new Error('Duplicate commission table');
    headers = [];
    function collectHeaders(child) {
      if (ts.isJsxElement(child) && child.openingElement.tagName.getText(ast) === 'th') {
        if (child.children.some(item => !ts.isJsxText(item))) throw new Error('Invalid commission header');
        headers.push(child.children.map(item => item.text).join('').trim());
      }
      ts.forEachChild(child, collectHeaders);
    }
    collectHeaders(node);
  }
  if (ts.isJsxElement(node) && node.openingElement.tagName.getText(ast) === 'p') {
    const text = node.children.map(child => ts.isJsxText(child) ? child.text : '').join('').trim().replace(/\s+/g, ' ');
    if (text.startsWith('Reset anual — a faturação conta desde a data de aniversário')) {
      if (note || node.children.some(child => !ts.isJsxText(child))) throw new Error('Invalid commission note');
      note = text;
    }
  }
  ts.forEachChild(node, visit);
}
visit(ast);
if (!tiers || tiers.length !== 5 || !note || !headers || headers.length !== 4) throw new Error('Missing commission information');
const result = { sourceSha256: extract(source).sourceSha256, headers, tiers, note };
const localeCopy = {
  en: { headers:['Tier', 'Gross annual billing', 'Monthly fee', 'Fee per CMI'], upTo:'up to', over:'above', month:'month' },
  fr: { headers:['Palier', 'Chiffre d’affaires brut / an', 'Frais mensuels', 'Frais par CMI'], upTo:'jusqu’à', over:'au-dessus de', month:'mois' },
};
const translations = {};
for (const locale of ['en', 'fr']) {
  const draft = JSON.parse(fs.readFileSync(`src/content/site-translations/comissoes-nota-${locale}.json`, 'utf8'));
  if (draft.locale !== locale || draft.reviewed !== false) throw new Error('Invalid commission draft');
  inline.apply(source, draft, { filter:item => item.text.startsWith('Reset anual') });
  const copy = localeCopy[locale];
  const translatedTiers = tiers.map(row => row.map(value => {
    const translated = value.replace(/^até /, `${copy.upTo} `).replace(/^acima de /, `${copy.over} `).replace('/mês', `/${copy.month}`);
    if (/até|acima de|mês/.test(translated) || JSON.stringify(value.match(/\d+/g) || []) !== JSON.stringify(translated.match(/\d+/g) || [])) throw new Error('Invalid commission value');
    return translated;
  }));
  translations[locale] = { headers:copy.headers, tiers:translatedTiers, note:draft.segments[0].text };
}
const code = `// Generated preview: unreviewed commercial translations and Portuguese original.\nexport const commissionTerms = ${JSON.stringify({ ...result, translations }, null, 2)} as const;\n`;
const file = '.tmp-i18n-prototype/src/lib/recruitment-commission-preview.ts';
if (process.argv.includes('--write')) fs.writeFileSync(file, code);
else if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== code) throw new Error('Commission preview is stale');
console.log('Recruitment commission source: current');
