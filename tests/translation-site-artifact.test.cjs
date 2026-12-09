const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const crypto = require('node:crypto');

test('developments drafts match the current public source and await review', () => {
  const hash = crypto.createHash('sha256').update(fs.readFileSync('src/app/empreendimentos/page.tsx')).digest('hex');
  for (const locale of ['en', 'fr']) {
    const draft = JSON.parse(fs.readFileSync(`src/content/site-translations/empreendimentos-${locale}.json`, 'utf8'));
    assert.equal(draft.locale, locale);
    assert.equal(draft.sourceSha256, hash);
    assert.equal(draft.reviewed, false);
    assert.deepEqual(draft.segments.map((segment) => segment.id), ['text.0', 'text.1']);
    assert.ok(draft.segments.every((segment) => typeof segment.text === 'string' && segment.text.trim()));
  }
});

test('about page drafts match the source and preserve numbers', () => {
  const hash = crypto.createHash('sha256').update(fs.readFileSync('src/app/quem-somos/page.tsx')).digest('hex');
  const drafts = ['en','fr'].map((locale) => JSON.parse(fs.readFileSync(`src/content/site-translations/quem-somos-${locale}.json`, 'utf8')));
  assert.deepEqual(drafts[0].source, drafts[1].source);
  for (const [index, locale] of ['en','fr'].entries()) {
    const draft = drafts[index];
    assert.equal(draft.locale, locale);
    assert.equal(draft.reviewed, false);
    assert.equal(draft.sourceSha256, hash);
    assert.equal(draft.source.length, 27);
    assert.equal(draft.segments.length, draft.source.length);
    for (let i = 0; i < draft.source.length; i++) {
      assert.equal(draft.segments[i].id, draft.source[i].id);
      assert.ok(draft.segments[i].text.trim());
      assert.deepEqual(draft.segments[i].text.match(/\d+/g) ?? [], draft.source[i].text.match(/\d+/g) ?? []);
    }
  }
});
