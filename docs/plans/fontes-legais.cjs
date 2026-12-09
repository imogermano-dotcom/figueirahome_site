/* eslint-disable @typescript-eslint/no-require-imports */
// Snapshot public preview sources for build-time use; --check writes nothing.
const fs = require('node:fs');
const path = require('node:path');
const { extractLegalSource } = require('./extrair-politicas.cjs');
const directory = path.join('src', 'content', 'legal', 'sources');
const check = process.argv.includes('--check');
const prototype = process.argv.includes('--check-prototype');
if (prototype && !check) throw new Error('Prototype checking requires --check');
for (const name of ['privacy', 'cookies']) {
  const file = path.join(directory, `${name}.json`);
  const expected = `${JSON.stringify(extractLegalSource(name, 'translation-preview'), null, 2)}\n`;
  if (check) {
    if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== expected) throw new Error(`Legal source snapshot is stale: ${name}`);
    if (prototype) {
      const actualPrototype = extractLegalSource(name, 'translation-preview', 'prototype');
      const prototypeSnapshot = path.join('.tmp-i18n-prototype', file);
      if (`${JSON.stringify(actualPrototype, null, 2)}\n` !== expected || !fs.existsSync(prototypeSnapshot) || fs.readFileSync(prototypeSnapshot, 'utf8') !== expected) throw new Error(`Prototype legal source or snapshot is stale: ${name}`);
    }
  } else {
    fs.mkdirSync(directory, { recursive: true });
    fs.writeFileSync(file, expected);
  }
  console.log(`${name}: ${check ? 'current' : 'snapshot prepared'}`);
}
