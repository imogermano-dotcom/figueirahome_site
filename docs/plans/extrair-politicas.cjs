/* eslint-disable @typescript-eslint/no-require-imports */
// Extract only the two public legal pages. No network, secrets or user input.
// Inline elements are placeholders: their tags and destinations stay in source.
const fs = require('node:fs');
const crypto = require('node:crypto');
const ts = require('typescript');

const files = {
  privacy: 'src/app/politica-privacidade/page.tsx',
  cookies: 'src/app/politica-cookies/page.tsx',
};

function extractLegalSource(name, edition = 'published', sourceTree = 'main') {
  if (!Object.hasOwn(files, name)) throw new Error('Unknown legal document');
  if (!['published', 'translation-preview'].includes(edition)) throw new Error('Unknown legal edition');
  if (!['main', 'prototype'].includes(sourceTree) || (sourceTree === 'prototype' && edition !== 'translation-preview')) throw new Error('Unknown legal source tree');
  const file = sourceTree === 'main' ? files[name] : files[name].replace('src/app/', '.tmp-i18n-prototype/src/app/(pt)/');
  const text = fs.readFileSync(file, 'utf8');
  const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  if (source.parseDiagnostics.length) throw new Error('Unable to parse legal source');
  const segments = [];
  const nodes = [];
  function serialize(children, inline) {
    return children.map((child) => {
      if (ts.isJsxText(child)) {
        if (/⟦|⟧/.test(child.text)) throw new Error('Reserved placeholder in source');
        // JSX text is rendered as plain text later, so entities must be real characters.
        return child.text.replace(/\s+/g, ' ').replace(/&([a-z]+|#\d+);/gi, (_whole, name) => {
          if (name !== 'quot') throw new Error('Unsupported legal entity');
          return '"';
        });
      }
      if (!ts.isJsxElement(child)) throw new Error('Unsupported legal inline content');
      const tag = child.openingElement.tagName.getText(source);
      if (!['a', 'strong', 'Link'].includes(tag)) throw new Error('Unsupported legal inline tag');
      const attrs = {};
      for (const property of child.openingElement.attributes.properties) {
        if (!ts.isJsxAttribute(property) || !property.initializer || !ts.isStringLiteral(property.initializer)) throw new Error('Unsupported legal attribute');
        const name = property.name.getText(source);
        if (!['href', 'target', 'rel'].includes(name) || Object.hasOwn(attrs, name)) throw new Error('Unsupported legal attribute');
        attrs[name] = property.initializer.text;
      }
      if (tag === 'strong' && Object.keys(attrs).length) throw new Error('Unexpected emphasis attributes');
      if (tag !== 'strong' && (!attrs.href || !/^(?:https:\/\/|mailto:|\/(?!\/))/.test(attrs.href))) throw new Error('Unsupported legal link');
      if (attrs.target && attrs.target !== '_blank') throw new Error('Unsupported legal target');
      const index = inline.length;
      inline.push({ tag, attrs });
      return `⟦${index}⟧${serialize(child.children, inline)}⟦/${index}⟧`;
    }).join('');
  }
  function visit(node) {
    if (ts.isJsxElement(node) && ['h1', 'h2', 'p'].includes(node.openingElement.tagName.getText(source))) {
      const inline = [];
      const value = serialize(node.children, inline).trim();
      if (value) {
        const id = `segment.${segments.length}`;
        segments.push({ id, text: value });
        nodes.push({ id, tag: node.openingElement.tagName.getText(source), inline });
      }
      return;
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
  if (!segments.length) throw new Error('No legal content found');
  if (edition === 'translation-preview' && name === 'cookies') {
    const oldText = 'O website utiliza cookies estritamente necessários ao seu funcionamento e à prestação dos serviços disponibilizados, incluindo o do seletor de idioma (Google Translate).';
    const newText = 'O website utiliza cookies estritamente necessários ao seu funcionamento e à prestação dos serviços disponibilizados.';
    const matches = segments.filter((segment) => segment.text === (sourceTree === 'main' ? oldText : newText));
    if (matches.length !== 1) throw new Error('Cookie policy source changed; review the preview draft');
    if (sourceTree === 'main') matches[0].text = newText;
  }
  const hash = crypto.createHash('sha256').update(JSON.stringify({ version: 1, edition, segments, nodes })).digest('hex');
  return { document: name, edition, source: files[name], hash, segments, nodes };
}

// Require precisely the original well-nested placeholders in the same order.
// Text is rendered as text by React, never interpreted as model-generated HTML.
function validateLegalTranslation(extracted, candidate) {
  if (!Array.isArray(candidate) || candidate.length !== extracted.segments.length) return false;
  return candidate.every((entry, index) => {
    const original = extracted.segments[index];
    if (!entry || entry.id !== original.id || typeof entry.text !== 'string' || !entry.text.trim()) return false;
    const markers = (value) => value.match(/⟦\/?\d+⟧/g) || [];
    if (JSON.stringify(markers(entry.text)) !== JSON.stringify(markers(original.text))) return false;
    return !/[⟦⟧]/.test(entry.text.replace(/⟦\/?\d+⟧/g, ''));
  });
}

if (require.main === module) {
  const result = ['privacy', 'cookies'].map((name) => extractLegalSource(name, 'translation-preview'));
  console.log(JSON.stringify(result, null, 2));
}
module.exports = { extractLegalSource, validateLegalTranslation };
