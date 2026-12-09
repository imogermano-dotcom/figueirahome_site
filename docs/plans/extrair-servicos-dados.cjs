/* eslint-disable @typescript-eslint/no-require-imports */
// Extract only explicitly identified public page data. Not a complete page translation.
const fs = require('node:fs');
const crypto = require('node:crypto');
const ts = require('typescript');

const objectFields = {
  metrics: ['label', 'note'],
  steps: ['title', 'text'],
  pillars: ['title', 'text', 'tag'],
  cases: ['title', 'badgeLabel', 'note', 'filmLabel'],
  videos: ['title', 'flag'],
  countries: ['name', 'soon'],
  techCards: ['title', 'text', 'badge'],
  ai247Cards: ['title', 'text'],
  aboutStats: ['label'],
  team: ['role', 'bio'],
  precoNums: ['label', 'note'],
};
const pairFields = { flowSteps: [0, 1], vsteps: [0, 1], properstarFlags: [0] };

function extract(source) {
  const ast = ts.createSourceFile('servicos.tsx', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  if (ast.parseDiagnostics.length) throw new Error('Invalid TSX');
  const segments = [], seen = new Set();
  function add(id, node) {
    if (!ts.isStringLiteral(node) || !node.text.trim()) throw new Error(`Unexpected source value: ${id}`);
    if (seen.has(id)) throw new Error('Duplicate field');
    seen.add(id);
    segments.push({id, text:node.text, start:node.getStart(ast), end:node.end});
  }
  for (const statement of ast.statements) {
    if (!ts.isVariableStatement(statement)) continue;
    for (const decl of statement.declarationList.declarations) {
      if (!ts.isIdentifier(decl.name)) continue;
      const name = decl.name.text;
      if (!Object.hasOwn(objectFields, name) && !Object.hasOwn(pairFields, name)) continue;
      const init = decl.initializer && ts.isAsExpression(decl.initializer) ? decl.initializer.expression : decl.initializer;
      if (!init || !ts.isArrayLiteralExpression(init)) throw new Error(`Unexpected array: ${name}`);
      init.elements.forEach((entry, index) => {
        if (Object.hasOwn(pairFields, name)) {
          if (!ts.isArrayLiteralExpression(entry)) throw new Error(`Unexpected pair: ${name}`);
          for (const field of pairFields[name]) add(`${name}.${index}.${field}`, entry.elements[field]);
          return;
        }
        if (!ts.isObjectLiteralExpression(entry)) throw new Error(`Unexpected object: ${name}`);
        const fields = objectFields[name];
        for (const prop of entry.properties) {
          if (!ts.isPropertyAssignment(prop) || !ts.isIdentifier(prop.name)) continue;
          const field = prop.name.text;
          if (fields.includes(field)) add(`${name}.${index}.${field}`, prop.initializer);
          if (name === 'cases' && field === 'metrics') {
            if (!ts.isArrayLiteralExpression(prop.initializer)) throw new Error('Unexpected case metrics');
            prop.initializer.elements.forEach((metric, n) => {
              if (!ts.isArrayLiteralExpression(metric) || metric.elements.length < 2) throw new Error('Unexpected case metric');
              add(`cases.${index}.metrics.${n}.label`, metric.elements[1]);
            });
          }
        }
      });
    }
  }
  return {sourceSha256:crypto.createHash('sha256').update(source).digest('hex'),segments};
}

function apply(source, candidate) {
  const current = extract(source);
  if (!candidate || candidate.sourceSha256 !== current.sourceSha256 || !Array.isArray(candidate.segments) ||
      candidate.segments.length !== current.segments.length) throw new Error('Source or coverage mismatch');
  const edits = current.segments.map((item, index) => {
    const translated = candidate.segments[index];
    if (!translated || translated.id !== item.id || typeof translated.text !== 'string' || !translated.text.trim() ||
        /[\r\n]/.test(translated.text) ||
        JSON.stringify(item.text.match(/\d+/g) || []) !== JSON.stringify(translated.text.match(/\d+/g) || [])) {
      throw new Error(`Invalid field: ${item.id}`);
    }
    return {start:item.start, end:item.end, value:JSON.stringify(translated.text)};
  });
  let result = source;
  for (const edit of edits.reverse()) result = result.slice(0,edit.start) + edit.value + result.slice(edit.end);
  const check = ts.createSourceFile('result.tsx', result, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  if (check.parseDiagnostics.length) throw new Error('Invalid result');
  return result;
}

if (require.main === module) {
  const source = fs.readFileSync('src/app/servicos/page.tsx','utf8');
  const result = extract(source);
  console.log(JSON.stringify({fields:result.segments.length, sourceSha256:result.sourceSha256,
    warning:'Only selected data fields; JSX, numeric labels, forms, and other components remain.'},null,2));
}
module.exports = {extract, apply};
