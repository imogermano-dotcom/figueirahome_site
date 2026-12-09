/* eslint-disable @typescript-eslint/no-require-imports */
const test = require('node:test');
const assert = require('node:assert/strict');
const { extractLegalSource, validateLegalTranslation } = require('../docs/plans/extrair-politicas.cjs');

for (const name of ['privacy', 'cookies']) test(`${name}: legal source and inline structure are protected`, () => {
  const result = extractLegalSource(name);
  assert.match(result.hash, /^[0-9a-f]{64}$/);
  assert.ok(result.segments.length > 10);
  assert.ok(result.nodes.some((node) => node.inline.length));
  assert.equal(validateLegalTranslation(result, result.segments), true);
  const changed = result.segments.map((segment) => ({ ...segment }));
  const withMarker = changed.find((segment) => segment.text.includes('⟦'));
  withMarker.text = withMarker.text.replace(/⟦\/?\d+⟧/, '');
  assert.equal(validateLegalTranslation(result, changed), false);
  assert.equal(validateLegalTranslation(result, result.segments.slice(1)), false);
});

test('preview cookie wording removes Google Translate while published source stays intact', () => {
  const published = extractLegalSource('cookies');
  const preview = extractLegalSource('cookies', 'translation-preview');
  assert.ok(published.segments.some((item) => item.text.includes('Google Translate')));
  assert.ok(preview.segments.every((item) => !item.text.includes('Google Translate')));
  assert.notEqual(published.hash, preview.hash);
});
