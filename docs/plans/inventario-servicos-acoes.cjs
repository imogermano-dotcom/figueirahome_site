/* eslint-disable @typescript-eslint/no-require-imports */
// This is an inventory, not a complete set of content ready for translation.
const fs = require('node:fs');
const {extract} = require('./extrair-servicos-inline.cjs');
const result = extract(fs.readFileSync('src/app/servicos/page.tsx','utf8'), {
  containers:['li','figcaption','a','button'],
  recurseUnsupported:true,
});
const entities = result.segments.filter(item => /&(?:[a-z]+|#\d+);/i.test(item.text));
console.log(JSON.stringify({
  groups:result.segments.length,
  unsupported:result.unsupported.length,
  withHtmlEntities:entities.length,
  items:result.segments.map(({id,line,tag,text}) => ({id,line,tag,text})),
  warning:'Review entity decoding and unsupported SVG/dynamic expressions before translation.',
},null,2));
