/* eslint-disable @typescript-eslint/no-require-imports */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {extract,validMarkers,apply} = require('../docs/plans/extrair-servicos-inline.cjs');

test('extracts full inline phrases and rejects changed markup markers', () => {
  const result=extract('const Page = () => <main><h1>Uma casa <strong>para si</strong><br />agora</h1><p>Valor: {price}</p></main>');
  assert.equal(result.segments.length,1);
  assert.equal(result.segments[0].text,'Uma casa ⟦0⟧para si⟦/0⟧⟦1⟧agora');
  assert.equal(result.segments[0].marks[0].tag,'strong');
  assert.equal(result.segments[0].marks[1].tag,'br');
  assert.equal(result.unsupported.length,1);
  assert.equal(validMarkers(result.segments[0].text,'A home ⟦0⟧for you⟦/0⟧⟦1⟧now'),true);
  assert.equal(validMarkers(result.segments[0].text,'A home ⟦0⟧for you⟦/1⟧⟦1⟧now'),false);
  assert.equal(validMarkers(result.segments[0].text,'A home ⟦0⟧for you⟦/0⟧⟦1⟧ [⟦'),false);
});

test('English and French drafts match the current source and preserve its markup', () => {
  const source = fs.readFileSync('src/app/servicos/page.tsx','utf8');
  const data = extract(source);
  assert.equal(data.segments.length,46);
  for (const locale of ['en','fr']) {
    const draft = JSON.parse(fs.readFileSync(`src/content/site-translations/servicos-inline-${locale}.json`,'utf8'));
    assert.equal(draft.locale,locale);
    assert.equal(draft.reviewed,false);
    const output = apply(source,draft);
    assert.match(output,/href="tel:\+351233408130"/);
    assert.match(output,/ref: "FH2560"/);
  }
});

test('restores only trusted markup and treats translation as text', () => {
  const source = 'const Page = () => <h1>Venda <strong className="safe">em 8 dias</strong><br />agora</h1>';
  const data = extract(source);
  const draft = {sourceSha256:data.sourceSha256,segments:[{id:'segment.0',text:'Sell ⟦0⟧in 8 days⟦/0⟧⟦1⟧<script>alert("x")</script>'}]};
  const output = apply(source,draft);
  assert.match(output,/<strong className="safe">/);
  assert.match(output,/<br \/>/);
  assert.match(output,/\{"<script>alert\(\\\"x\\\"\)<\/script>"\}/);
  assert.throws(() => apply(source+' ',draft),/mismatch/);
  assert.throws(() => apply(source,{...draft,segments:[{id:'segment.0',text:'Sell ⟦0⟧in 9 days⟦\/0⟧⟦1⟧'}]}),/Invalid translation/);
  assert.throws(() => apply(source,{...draft,segments:[{id:'segment.0',text:'Sell ⟦0⟧in 8 days⟦\/1⟧⟦1⟧'}]}),/Invalid translation/);
});
