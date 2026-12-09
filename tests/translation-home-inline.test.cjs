/* eslint-disable @typescript-eslint/no-require-imports */
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const inline=require('../docs/plans/extrair-servicos-inline.cjs');

test('home drafts match current source and retain facts and routes',()=>{
  const source=fs.readFileSync('src/app/page.tsx','utf8');
  assert.equal(inline.extract(source).segments.length,9);
  for(const locale of ['en','fr']) {
    const draft=JSON.parse(fs.readFileSync(`src/content/site-translations/home-inline-${locale}.json`,'utf8'));
    assert.equal(draft.locale,locale);
    assert.equal(draft.reviewed,false);
    const result=inline.apply(source,draft,{language:locale});
    assert.match(result,/2009/);
    assert.match(result,/7968/);
    assert.match(result,/href="\/imoveis"/);
    assert.throws(()=>inline.apply(source+' ',draft,{language:locale}),/mismatch/);
  }
});
