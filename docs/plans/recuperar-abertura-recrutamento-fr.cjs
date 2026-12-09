/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('node:fs');
const inline = require('./extrair-servicos-inline.cjs');
const source = fs.readFileSync('src/app/recrutamento/page.tsx', 'utf8');
const rejected = JSON.parse(fs.readFileSync('.translation-work/site/recrutamento-abertura-fr-rejected.json', 'utf8'));
const ids = ['segment.0','segment.1','segment.2','segment.39','segment.40','segment.42','segment.44'];
if (rejected.locale !== 'fr' || JSON.stringify(rejected.invalid) !== JSON.stringify(['segment.2']) || !Array.isArray(rejected.segments) || rejected.segments.length !== ids.length) throw new Error('Unexpected rejected draft');
const segments = rejected.segments.map((item, index) => {
  if (item.id !== ids[index]) throw new Error('Unexpected segment');
  if (item.id === 'segment.2') {
    if (item.text !== "Cela prend moins d'une minute. Sans engagement.") throw new Error('Unexpected timing');
    return { ...item, text:"Cela prend moins de 1 minute. Sans engagement." };
  }
  if (item.id === 'segment.40') {
    if (!item.text.includes('conclure des résultats significatifs')) throw new Error('Unexpected case text');
    return { ...item, text:item.text.replace('conclure des résultats significatifs', 'obtenir des résultats significatifs') };
  }
  return item;
});
const draft = { locale:'fr', sourceSha256:rejected.sourceSha256, segments, reviewed:false };
inline.apply(source, draft, { decodeEntities:true, filter:item => ids.includes(item.id) });
if (process.argv.includes('--write')) fs.writeFileSync('src/content/site-translations/recrutamento-abertura-fr.json', JSON.stringify(draft, null, 2) + '\n', { flag:'wx' });
console.log('French recruitment opening: validated as unreviewed draft');
