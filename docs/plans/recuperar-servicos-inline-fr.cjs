/* eslint-disable @typescript-eslint/no-require-imports */
// Recover exactly the reviewed, already-paid batch; never call the provider.
const fs = require('node:fs');
const {extract,validMarkers} = require('./extrair-servicos-inline.cjs');
const base = '.translation-work/site/servicos-inline-fr-';
const rejectedFile = base + 'rejected.json';
const checkpointFile = base + 'checkpoint.json';
const archive = base + 'recovered-hours.json';
const lock = '.translation-work/site/servicos-inline.lock';
const source = extract(fs.readFileSync('src/app/servicos/page.tsx','utf8'));
const rejected = JSON.parse(fs.readFileSync(rejectedFile,'utf8'));
const checkpoint = JSON.parse(fs.readFileSync(checkpointFile,'utf8'));
if (fs.existsSync(archive) || rejected.locale !== 'fr' || checkpoint.locale !== 'fr' ||
    rejected.sourceSha256 !== source.sourceSha256 || checkpoint.sourceSha256 !== source.sourceSha256 ||
    JSON.stringify(rejected.invalid) !== JSON.stringify(['segment.23','segment.25'])) throw new Error('Unexpected recovery state');
const expected = source.segments.slice(checkpoint.segments.length,checkpoint.segments.length + rejected.batch.length);
if (expected.length !== rejected.batch.length || expected.some((s,i) => s.id !== rejected.batch[i].id || s.text !== rejected.batch[i].text) ||
    rejected.segments.length !== expected.length || rejected.segments.some((s,i) => s.id !== expected[i].id || typeof s.text !== 'string')) throw new Error('Batch mismatch');
const replacements = {
  'segment.23':['Des outils qui travaillent pour vous, 24 heures sur 24','Des outils qui travaillent pour vous, 24 heures par jour'],
  'segment.25':['À 4 heures du matin comme à 16 heures, vous ne perdez jamais un client','À 4 heures du matin comme à 4 heures de l’après-midi, vous ne perdez jamais un client'],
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
