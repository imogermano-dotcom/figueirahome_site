/* eslint-disable @typescript-eslint/no-require-imports */
const test = require('node:test');
const assert = require('node:assert/strict');
const {extract,apply} = require('../docs/plans/extrair-servicos-acoes.cjs');
const {applyPartial} = require('../docs/plans/aplicar-servicos-parcial.cjs');
const fs = require('node:fs');

test('extracts actions with decoded quotes and keeps contact links unchanged', () => {
  const source = 'const Page=()=> <main><ul><li>Visite &ldquo;primeiro&rdquo;</li></ul><a href="mailto:x@example.test">x@example.test</a><a href="#contacto"><span>Pedir</span> avaliação</a></main>';
  const result=extract(source);
  assert.equal(result.segments.length,2);
  assert.equal(result.segments[0].text,'Visite “primeiro”');
  const candidate={sourceSha256:result.sourceSha256,segments:[
    {id:result.segments[0].id,text:'Visit “first”'},
    {id:result.segments[1].id,text:'⟦0⟧Request⟦/0⟧ a valuation'},
  ]};
  const output=apply(source,candidate);
  assert.match(output,/href="mailto:x@example.test">x@example.test<\/a>/);
  assert.match(output,/<span>\{"Request"\}<\/span>/);
  assert.match(output,/\{"Visit “first”"\}/);
  assert.throws(()=>apply(source+' ',candidate),/mismatch/);
});

test('current drafts compose without altering links or property references', () => {
  const source=fs.readFileSync('src/app/servicos/page.tsx','utf8');
  assert.equal(extract(source).segments.length,24);
  for (const locale of ['en','fr']) {
    const read=name => JSON.parse(fs.readFileSync(`src/content/site-translations/servicos-${name}-${locale}.json`,'utf8'));
    const draft=read('acoes');
    assert.equal(draft.reviewed,false);
    const result=applyPartial(source,read('dados'),read('inline'),draft);
    assert.match(result,/href="mailto:geral@figueirahome.pt"/);
    assert.match(result,/ref: "FH2560"/);
    assert.match(result,/420\.000 €/);
  }
});
