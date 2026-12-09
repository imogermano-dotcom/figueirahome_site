/* eslint-disable @typescript-eslint/no-require-imports */
// Read-only inventory for designing the services-page translation. It does not
// claim complete coverage and never sends source or customer data to an API.
const fs = require('node:fs');
const crypto = require('node:crypto');
const ts = require('typescript');
const file = 'src/app/servicos/page.tsx';
const input = fs.readFileSync(file,'utf8');
const ast = ts.createSourceFile(file,input,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
const copyKeys = new Set(['title','description','text','tag','note','label','badgeLabel','filmLabel','soon','suffix','role','bio','flag','value']);
const attributeKeys = new Set(['alt','aria-label','title','placeholder']);
const segments = [];
const seen = new Set();
const normalize = (value) => value.replace(/\\u([0-9a-f]{4})/gi,(_match,hex) => String.fromCharCode(parseInt(hex,16))).trim();
function add(value, kind, node) {
  const text = normalize(value);
  if (!text || seen.has(`${kind}\0${text}`)) return;
  seen.add(`${kind}\0${text}`);
  const {line} = ast.getLineAndCharacterOfPosition(node.getStart(ast));
  segments.push({id:`segment.${segments.length}`, kind, line:line+1, text});
}
function walk(node) {
  if (ts.isJsxText(node)) add(node.text,'jsx-text',node);
  if (ts.isJsxExpression(node) && node.expression && ts.isStringLiteral(node.expression)) add(node.expression.text,'jsx-expression',node);
  if (ts.isJsxAttribute(node) && attributeKeys.has(node.name.getText(ast)) && node.initializer && ts.isStringLiteral(node.initializer)) add(node.initializer.text,'attribute',node);
  if (ts.isPropertyAssignment(node) && ts.isIdentifier(node.name) && copyKeys.has(node.name.text) && ts.isStringLiteral(node.initializer)) add(node.initializer.text,'object-copy',node);
  if (ts.isVariableDeclaration(node) && node.initializer && ts.isIdentifier(node.name)) {
    const name=node.name.text;
    const initializer=ts.isAsExpression(node.initializer) ? node.initializer.expression : node.initializer;
    if (ts.isArrayLiteralExpression(initializer)) {
      if (name === 'countries') {
        for (const entry of initializer.elements) if (ts.isObjectLiteralExpression(entry)) for (const property of entry.properties) {
          if (ts.isPropertyAssignment(property) && ts.isIdentifier(property.name) && property.name.text === 'name' && ts.isStringLiteral(property.initializer)) add(property.initializer.text,'country-name',property);
        }
      }
      if (['flowSteps','vsteps','properstarFlags'].includes(name)) {
        for (const entry of initializer.elements) if (ts.isArrayLiteralExpression(entry)) {
          const elements=name === 'properstarFlags' ? entry.elements.slice(0,1) : entry.elements;
          for (const value of elements) if (ts.isStringLiteral(value)) add(value.text,'array-copy',value);
        }
      }
      if (name === 'cases') {
        for (const entry of initializer.elements) if (ts.isObjectLiteralExpression(entry)) for (const property of entry.properties) {
          if (ts.isPropertyAssignment(property) && ts.isIdentifier(property.name) && property.name.text === 'metrics' && ts.isArrayLiteralExpression(property.initializer)) {
            for (const metric of property.initializer.elements) if (ts.isArrayLiteralExpression(metric) && metric.elements[1] && ts.isStringLiteral(metric.elements[1])) add(metric.elements[1].text,'metric-label',metric.elements[1]);
          }
        }
      }
    }
  }
  ts.forEachChild(node,walk);
}
walk(ast);
if (process.argv.slice(2).some((arg) => arg !== '--write')) throw new Error('Usage: node inventario-servicos.cjs [--write]');
const counts = Object.fromEntries([...new Set(segments.map((item) => item.kind))].map((kind) => [kind,segments.filter((item) => item.kind===kind).length]));
console.log(JSON.stringify({file,sourceSha256:crypto.createHash('sha256').update(input).digest('hex'),counts,total:segments.length,warning:'Inventory is incomplete: arrays, inline markup, expressions and imported components require review.'},null,2));
if (process.argv.includes('--write')) {
  fs.mkdirSync('.translation-work/site',{recursive:true});
  fs.writeFileSync('.translation-work/site/servicos-inventory.json',JSON.stringify({file,segments},null,2)+'\n');
  console.log('Inventory saved locally for review.');
}
