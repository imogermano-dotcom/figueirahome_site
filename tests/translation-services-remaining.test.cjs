/* eslint-disable @typescript-eslint/no-require-imports */
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {extract,apply}=require('../docs/plans/extrair-servicos-restantes.cjs');
const {applyPartial}=require('../docs/plans/aplicar-servicos-parcial.cjs');
test('extracts only selected public details and protects numbers and structure',() => {
  const source='const metrics=[{value:8,suffix:" em 10"}];const C=()=> <><img alt="Casa de 2 pisos" src="/2.jpg"/>{["Estudo de mercado fundamentado do seu imóvel","Plano","Análise","Consultor"].map(item=><span>{item}</span>)}</>';
  const data=extract(source);
  assert.equal(data.segments.length,6);
  const draft={sourceSha256:data.sourceSha256,segments:data.segments.map(s=>({id:s.id,text:s.text.replace('em 10','in 10').replace('Casa de 2 pisos','2-storey house').replace('Estudo de mercado fundamentado do seu imóvel','Property market study')}))};
  const output=apply(source,draft);
  assert.match(output,/suffix:" in 10"/);
  assert.match(output,/alt=\{"2-storey house"\}/);
  assert.match(output,/src="\/2.jpg"/);
  assert.throws(()=>apply(source+' ',draft),/mismatch/);
  draft.segments[0].text='in 11';
  assert.throws(()=>apply(source,draft),/Invalid translation/);
});

test('remaining drafts compose with all other current services translations',() => {
  const source=fs.readFileSync('src/app/servicos/page.tsx','utf8');
  assert.equal(extract(source).segments.length,14);
  for(const locale of ['en','fr']) {
    const read=kind=>JSON.parse(fs.readFileSync(`src/content/site-translations/servicos-${kind}-${locale}.json`,'utf8'));
    const draft=read('restantes');
    assert.equal(draft.reviewed,false);
    const output=applyPartial(source,read('dados'),read('inline'),read('acoes'),true,read('rotulos'),draft);
    assert.match(output,/ref: "FH2560"/);
    assert.match(output,/href="mailto:geral@figueirahome.pt"/);
    assert.match(output,/420\.000 €/);
  }
});
