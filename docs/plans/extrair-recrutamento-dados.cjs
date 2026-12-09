/* eslint-disable @typescript-eslint/no-require-imports */
// Offline inventory of explicitly selected public marketing copy. Commission
// tiers and unrelated strings are excluded until their handling is reviewed.
const crypto = require('node:crypto');
const fs = require('node:fs');
const ts = require('typescript');

const groups = {
  fitReasons: [1, 2],
  differentiators: [1, 2],
  trainingModules: [1],
  academyTopics: null,
  benefits: [0, 1],
  howWeWork: [1, 2],
  processSteps: [1, 2],
  commonDoubts: [0, 1],
  faqs: [0, 1],
};

function extract(source) {
  const ast = ts.createSourceFile('recrutamento.tsx', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  if (ast.parseDiagnostics.length) throw new Error('Invalid TSX source');
  const seen = new Set();
  const segments = [];
  function add(id, node) {
    if (!node || !ts.isStringLiteral(node) || !node.text.trim()) throw new Error(`Unexpected item: ${id}`);
    segments.push({ id, text: node.text, start: node.getStart(ast), end: node.end });
  }
  function visit(node) {
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && Object.hasOwn(groups, node.name.text)) {
      const name = node.name.text;
      if (seen.has(name)) throw new Error(`Duplicate group: ${name}`);
      seen.add(name);
      let initializer = node.initializer;
      if (initializer && ts.isAsExpression(initializer)) initializer = initializer.expression;
      if (!initializer || !ts.isArrayLiteralExpression(initializer) || !initializer.elements.length) throw new Error(`Invalid group: ${name}`);
      initializer.elements.forEach((row, index) => {
        const fields = groups[name];
        if (fields === null) return add(`${name}.${index}`, row);
        if (!ts.isArrayLiteralExpression(row)) throw new Error(`Invalid row: ${name}.${index}`);
        fields.forEach(field => add(`${name}.${index}.${field}`, row.elements[field]));
      });
    }
    ts.forEachChild(node, visit);
  }
  visit(ast);
  if (seen.size !== Object.keys(groups).length) throw new Error('Missing recruitment group');
  return { sourceSha256: crypto.createHash('sha256').update(source).digest('hex'), segments };
}

function apply(source, draft) {
  const current = extract(source);
  if (!draft || draft.sourceSha256 !== current.sourceSha256 || !Array.isArray(draft.segments) || draft.segments.length !== current.segments.length) throw new Error('Source or coverage mismatch');
  const edits = current.segments.map((item, index) => {
    const translated = draft.segments[index];
    if (!translated || translated.id !== item.id || typeof translated.text !== 'string' || !translated.text.trim() || /[\r\n]/.test(translated.text) ||
        JSON.stringify(item.text.match(/\d+/g) || []) !== JSON.stringify(translated.text.match(/\d+/g) || [])) throw new Error(`Invalid translation: ${item.id}`);
    return { start: item.start, end: item.end, value: JSON.stringify(translated.text) };
  });
  let output = source;
  for (const edit of edits.reverse()) output = output.slice(0, edit.start) + edit.value + output.slice(edit.end);
  if (ts.createSourceFile('recrutamento.tsx', output, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX).parseDiagnostics.length) throw new Error('Invalid output');
  return output;
}

if (require.main === module) {
  const result = extract(fs.readFileSync('src/app/recrutamento/page.tsx', 'utf8'));
  const counts = {};
  for (const item of result.segments) counts[item.id.split('.')[0]] = (counts[item.id.split('.')[0]] || 0) + 1;
  console.log(JSON.stringify({ sourceSha256: result.sourceSha256, counts, total: result.segments.length }, null, 2));
}
module.exports = { extract, apply };
