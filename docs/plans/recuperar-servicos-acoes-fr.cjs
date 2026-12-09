/* eslint-disable @typescript-eslint/no-require-imports */
// Recover exactly the reviewed, already-paid batch; never call the provider.
const fs = require('node:fs');
const {extract,validMarkers} = require('./extrair-servicos-acoes.cjs');
const base = '.translation-work/site/servicos-acoes-fr-';
const rejectedFile = base + 'rejected.json';
const checkpointFile = base + 'checkpoint.json';
const archive = base + 'recovered-hours.json';
const lock = '.translation-work/site/servicos-acoes.lock';
const source = extract(fs.readFileSync('src/app/servicos/page.tsx','utf8'));
const rejected = JSON.parse(fs.readFileSync(rejectedFile,'utf8'));
const checkpoint = fs.existsSync(checkpointFile) ? JSON.parse(fs.readFileSync(checkpointFile,'utf8')) : {locale:'fr',sourceSha256:source.sourceSha256,segments:[]};
if (fs.existsSync(archive) || rejected.locale !== 'fr' || checkpoint.locale !== 'fr' ||
    rejected.sourceSha256 !== source.sourceSha256 || checkpoint.sourceSha256 !== source.sourceSha256 ||
    JSON.stringify(rejected.invalid) !== JSON.stringify(['segment.14'])) throw new Error('Unexpected recovery state');
const expected = source.segments.slice(checkpoint.segments.length,checkpoint.segments.length + rejected.batch.length);
if (expected.length !== rejected.batch.length || expected.some((s,i) => s.id !== rejected.batch[i].id || s.text !== rejected.batch[i].text) ||
    rejected.segments.length !== expected.length || rejected.segments.some((s,i) => s.id !== expected[i].id || typeof s.text !== 'string')) throw new Error('Batch mismatch');
const replacements = {
  'segment.14':['Agent IA disponible 24h/24 et 7j/7, dans n\'importe quelle langue — répond immédiatement aux questions et, en cas d\'intérêt réel, transmet le dossier à un conseiller','Agent IA disponible 24/7, dans n\'importe quelle langue — répond immédiatement aux questions et, en cas d\'intérêt réel, oriente vers un conseiller'],
};
const recovered = rejected.segments.map(segment => {
  const pair = replacements[segment.id];
  if (!pair) return segment;
  if (segment.text !== pair[0]) throw new Error('Unexpected translation');
  return {...segment,text:pair[1]};
});
if (recovered.some((s,i) => !validMarkers(expected[i].text,s.text) || JSON.stringify(s.text.match(/\d+/g)||[]) !== JSON.stringify(expected[i].text.match(/\d+/g)||[]))) throw new Error('Validation failed');
const fd = fs.openSync(lock,'wx');
try {
  const tmp = checkpointFile + '.tmp';
  fs.writeFileSync(tmp,JSON.stringify({...checkpoint,segments:[...checkpoint.segments,...recovered]},null,2)+'\n',{flag:'wx'});
  fs.renameSync(tmp,checkpointFile);
  fs.renameSync(rejectedFile,archive);
  console.log('Recovered paid batch after reviewing time notation; still requires review.');
} finally { fs.closeSync(fd); fs.unlinkSync(lock); }
