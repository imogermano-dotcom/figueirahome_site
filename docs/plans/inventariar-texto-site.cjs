// Offline inventory for review. This is deliberately not a translation or a
// completeness check: strings in variables, data and expressions need review.
const fs = require('fs');
const path = require('path');
const ts = require('typescript');
const root = process.cwd();
const files = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (full === path.join(root, 'src', 'app', 'api')) continue;
      walk(full);
    } else if (entry.isFile() && entry.name.endsWith('.tsx')) files.push(full);
  }
}
walk(path.join(root, 'src', 'app'));
walk(path.join(root, 'src', 'components'));
const relevantAttributes = new Set(['placeholder', 'title', 'aria-label', 'alt']);
const records = [];
for (const file of files.sort()) {
  const source = ts.createSourceFile(file, fs.readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  function record(node, kind, text) {
    const value = text.replace(/\s+/g, ' ').trim();
    if (!/\p{L}/u.test(value)) return;
    const position = source.getLineAndCharacterOfPosition(node.getStart(source));
    records.push({ file: path.relative(root, file).replaceAll('\\', '/'), line: position.line + 1, kind, text: value });
  }
  function visit(node) {
    if (ts.isJsxText(node)) record(node, 'jsx', node.text);
    if (ts.isJsxAttribute(node) && relevantAttributes.has(node.name.getText(source)) && node.initializer && ts.isStringLiteral(node.initializer)) {
      record(node, node.name.getText(source), node.initializer.text);
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
}
const output = { description: 'Inventário parcial estático; não inclui conteúdo em variáveis, JSON, expressões ou APIs.', fileCount: files.length, count: records.length, records };
fs.writeFileSync(path.join(root, 'docs', 'plans', 'inventario-i18n.json'), JSON.stringify(output, null, 2) + '\n');
console.log(`Inventário parcial: ${files.length} ficheiros e ${records.length} ocorrências estáticas.`);
