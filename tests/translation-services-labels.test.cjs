/* eslint-disable @typescript-eslint/no-require-imports */
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {extract,apply}=require('../docs/plans/extrair-servicos-rotulos.cjs');
const {applyPartial}=require('../docs/plans/aplicar-servicos-parcial.cjs');

test('translates standalone labels without touching headings, links or numbers', () => {
  const source='const A=()=> <main><h1>Uma casa</h1><span className="badge"><i /> Desde 2009</span><a href="mailto:x@example.test">x@example.test</a></main>';
  const data=extract(source);
  assert.deepEqual(data.segments.map(s=>s.text),['Desde 2009']);
  const draft={sourceSha256:data.sourceSha256,segments:[{id:'label.0',text:'Since 2009'}]};
  const result=apply(source,draft,'en');
  assert.match(result,/<h1>Uma casa<\/h1>/);
  assert.match(result,/<span lang="en">\{" Since 2009"\}<\/span>/);
  assert.match(result,/href="mailto:x@example.test">x@example.test/);
  assert.throws(()=>apply(source,{...draft,segments:[{id:'label.0',text:'Since 2010'}]},'en'),/Invalid label/);
});

test('label drafts compose with other current services translations', () => {
  const source=fs.readFileSync('src/app/servicos/page.tsx','utf8');
  assert.equal(extract(source).segments.length,44);
  for(const locale of ['en','fr']) {
    const read=kind=>JSON.parse(fs.readFileSync(`src/content/site-translations/servicos-${kind}-${locale}.json`,'utf8'));
    const draft=read('rotulos');
    assert.equal(draft.reviewed,false);
    const output=applyPartial(source,read('dados'),read('inline'),read('acoes'),true,draft);
    assert.match(output,/ref: "FH2560"/);
    assert.match(output,/href="mailto:geral@figueirahome.pt"/);
    assert.match(output,/420\.000 €/);
  }
});
