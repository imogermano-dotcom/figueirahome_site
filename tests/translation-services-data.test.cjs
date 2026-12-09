/* eslint-disable @typescript-eslint/no-require-imports */
const test = require('node:test');
const assert = require('node:assert/strict');
const {extract, apply} = require('../docs/plans/extrair-servicos-dados.cjs');
const fs = require('node:fs');
const {applyPartial} = require('../docs/plans/aplicar-servicos-parcial.cjs');

test('translates only selected labels, preserving prices, refs, links and names', () => {
  const source = 'const cases = [{ref:"FH123",title:"Casa T2",metrics:[["420.000 €","valor pedido",true]],videoId:"abc"}] as const; const team=[{name:"Ana",role:"Consultora",bio:"Desde 2009"}];';
  const data = extract(source);
  assert.deepEqual(data.segments.map(x => x.id), ['cases.0.title','cases.0.metrics.0.label','team.0.role','team.0.bio']);
  const candidate = {sourceSha256:data.sourceSha256,segments:data.segments.map(x => ({id:x.id,text:x.text.replace('Casa','House').replace('valor pedido','asking price').replace('Consultora','Consultant').replace('Desde','Since')}))};
  const output=apply(source,candidate);
  assert.match(output,/ref:"FH123"/);
  assert.match(output,/\["420\.000 €","asking price",true\]/);
  assert.match(output,/videoId:"abc"/);
  assert.match(output,/name:"Ana"/);
  assert.match(output,/"House T2"/);
  assert.throws(() => apply(source+' ',candidate),/mismatch/);
  const changed = structuredClone(candidate);
  changed.segments[0].text='House T3';
  assert.throws(() => apply(source,changed),/Invalid field/);
  assert.throws(() => apply(source,{...candidate,segments:candidate.segments.slice(1)}),/mismatch/);
});

test('services drafts cover the current public data and remain unreviewed', () => {
  const source = fs.readFileSync('src/app/servicos/page.tsx','utf8');
  const fields = extract(source).segments;
  assert.equal(fields.length,173);
  for (const locale of ['en','fr']) {
    const draft=JSON.parse(fs.readFileSync(`src/content/site-translations/servicos-dados-${locale}.json`,'utf8'));
    const inline=JSON.parse(fs.readFileSync(`src/content/site-translations/servicos-inline-${locale}.json`,'utf8'));
    assert.equal(draft.locale,locale);
    assert.equal(draft.reviewed,false);
    const output=apply(source,draft);
    assert.match(output,/ref: "FH2560"/);
    assert.match(output,/420\.000 €/);
    assert.match(output,/videoId: "d2JKQDHVWlA"/);
    assert.match(output,/name: "Sofia Monteiro"/);
    const combined=applyPartial(source,draft,inline);
    assert.match(combined,/ref: "FH2560"/);
    assert.match(combined,/420\.000 €/);
    assert.match(combined,/href="tel:\+351233408130"/);
    assert.throws(() => applyPartial(source+' ',draft,inline),/mismatch/);
  }
});
