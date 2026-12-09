/* eslint-disable @typescript-eslint/no-require-imports */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const inline = require('../docs/plans/extrair-servicos-inline.cjs');

test('simulator drafts retain the numerical disclaimer, calculations and controls', () => {
  const source = fs.readFileSync('src/components/recruitment/income-simulator.tsx', 'utf8');
  const sourceData = inline.extract(source, { decodeEntities:true });
  assert.equal(sourceData.segments.length, 9);
  for (const locale of ['en', 'fr']) {
    const draft = JSON.parse(fs.readFileSync(`src/content/site-translations/simulador-inline-${locale}.json`, 'utf8'));
    assert.equal(draft.locale, locale);
    assert.equal(draft.reviewed, false);
    const output = inline.apply(source, draft, { decodeEntities:true, language:locale });
    assert.match(output, /calcAno1\(income\)/);
    assert.match(output, /calc3anos\(income\)/);
    assert.match(output, /onChange=\{\(e\) => setIncome\(Number\(e.target.value\)\)\}/);
    assert.match(output, /2025/);
    const invalid = structuredClone(draft);
    invalid.segments.find(item => item.id === 'segment.8').text = 'Guaranteed results in 2026';
    assert.throws(() => inline.apply(source, invalid, { decodeEntities:true, language:locale }), /Invalid translation/);
    assert.throws(() => inline.apply(source + ' ', draft, { decodeEntities:true, language:locale }), /mismatch/);
  }
});

test('generated simulator labels preserve the controls, warning and source calculations', () => {
  for (const [locale, label, noGuarantee] of [
    ['en', 'Desired annual net income', 'They do not constitute a guarantee of results.'],
    ['fr', 'Revenu net annuel souhaité', 'Elles ne constituent pas une garantie de résultats.'],
  ]) {
    const code = fs.readFileSync(`.tmp-i18n-prototype/src/components/recruitment/income-simulator-preview-${locale}.tsx`, 'utf8');
    assert.ok(code.includes(`aria-label=${JSON.stringify(label)}`));
    assert.ok(code.includes(noGuarantee));
    assert.ok(code.includes('calcAno1(income)'));
    assert.ok(code.includes('calc3anos(income)'));
    assert.ok(code.includes('estimatedHoursPerWeek(result)'));
    assert.ok(code.includes('onChange={(e) => setIncome(Number(e.target.value))}'));
    assert.ok(code.includes(`lang="${locale}">{hoursNote}`));
  }
});
