/* eslint-disable @typescript-eslint/no-require-imports */
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {extract,apply}=require('../docs/plans/extrair-home-dados.cjs');

test('home data selection excludes names, numbers and destination URLs',()=>{
  const source=fs.readFileSync('src/app/page.tsx','utf8');
  const data=extract(source);
  assert.equal(data.segments.length,26);
  assert.ok(!data.segments.some(s=>s.text.includes('Ana Carvalho')||s.text.startsWith('/')));
  const draft={sourceSha256:data.sourceSha256,segments:data.segments.map(s=>({id:s.id,text:s.text}))};
  assert.equal(apply(source,draft).includes('"Ana Carvalho"'),true);
  assert.match(apply(source,draft),/\/contacto\?pedido=avaliacao/);
  const wrong=structuredClone(draft);
  wrong.segments.find(s=>s.id==='services.0.2').text='Mais de 79 imóveis';
  assert.throws(()=>apply(source,wrong),/Invalid translation/);
  assert.throws(()=>apply(source+' ',draft),/mismatch/);
});

test('English and French home drafts preserve original facts and personal names',()=>{
  const source=fs.readFileSync('src/app/page.tsx','utf8');
  for(const locale of ['en','fr']) {
    const draft=JSON.parse(fs.readFileSync(`src/content/site-translations/home-dados-${locale}.json`,'utf8'));
    assert.equal(draft.reviewed,false);
    assert.equal(draft.locale,locale);
    const output=apply(source,draft);
    assert.match(output,/"Ana Carvalho"/);
    assert.match(output,/"Ricardo Silva"/);
    assert.match(output,/\/contacto\?pedido=avaliacao/);
    assert.match(output,/78/);
  }
});
