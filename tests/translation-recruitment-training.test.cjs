/* eslint-disable @typescript-eslint/no-require-imports */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {execFileSync} = require('node:child_process');

test('training preview uses current drafts and preserves the source line break', () => {
  execFileSync(process.execPath, ['docs/plans/preparar-formacao-recrutamento.cjs'], {stdio:'pipe'});
  const generated = fs.readFileSync('.tmp-i18n-prototype/src/lib/recruitment-training-preview.ts', 'utf8');
  for (const locale of ['en','fr']) {
    const draft = JSON.parse(fs.readFileSync(`src/content/site-translations/recrutamento-formacao-${locale}.json`, 'utf8'));
    assert.equal(draft.reviewed, false);
    assert.equal(draft.segments.length, 12);
    assert.match(draft.segments.find((item) => item.id === 'segment.21').text, /11/);
    const lineBreak = draft.segments.find((item) => item.id === 'segment.35').text;
    assert.ok(generated.includes(JSON.stringify(lineBreak.replace('⟦0⟧', '\n').replace(/⟦\/?\d+⟧/g,''))));
  }
});
