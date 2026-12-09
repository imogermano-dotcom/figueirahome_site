/* eslint-disable @typescript-eslint/no-require-imports */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const inline = require('../docs/plans/extrair-servicos-inline.cjs');

test('recruitment opening drafts match the source and preserve case-year and formatting', () => {
  const source = fs.readFileSync('src/app/recrutamento/page.tsx', 'utf8');
  const ids = ['segment.0','segment.1','segment.2','segment.39','segment.40','segment.42','segment.44'];
  const options = { decodeEntities:true, filter:item => ids.includes(item.id) };
  const original = inline.extract(source, options);
  assert.equal(original.segments.length, 7);
  for (const locale of ['en','fr']) {
    const draft = JSON.parse(fs.readFileSync(`src/content/site-translations/recrutamento-abertura-${locale}.json`, 'utf8'));
    assert.equal(draft.locale, locale);
    assert.equal(draft.reviewed, false);
    assert.doesNotThrow(() => inline.apply(source, draft, options));
    const changed = structuredClone(draft);
    changed.segments.find(item => item.id === 'segment.42').text = '2026';
    assert.throws(() => inline.apply(source, changed, options), /Invalid translation/);
  }
});
