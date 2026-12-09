/* eslint-disable @typescript-eslint/no-require-imports */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { extract, apply } = require('../docs/plans/extrair-recrutamento-dados.cjs');

test('recruitment inventory is limited to selected public content and preserves the source structure', () => {
  const source = fs.readFileSync('src/app/recrutamento/page.tsx', 'utf8');
  const result = extract(source);
  assert.ok(result.segments.length > 50);
  assert.ok(result.segments.some(item => item.id.startsWith('faqs.')));
  assert.ok(result.segments.every(item => !item.id.startsWith('commissionTiers.')));
  const draft = { sourceSha256: result.sourceSha256, segments: result.segments.map(({ id, text }) => ({ id, text })) };
  const output = apply(source, draft);
  assert.match(output, /commissionTiers/);
  assert.match(output, /€100\/mês/);
  assert.throws(() => apply(source + ' ', draft), /mismatch/);
  const wrong = structuredClone(draft);
  wrong.segments[0].id = 'wrong';
  assert.throws(() => apply(source, wrong), /Invalid translation/);
  const extraNumber = structuredClone(draft);
  extraNumber.segments[0].text += ' 100';
  assert.throws(() => apply(source, extraNumber), /Invalid translation/);
});
