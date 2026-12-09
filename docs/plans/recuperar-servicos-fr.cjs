/* eslint-disable @typescript-eslint/no-require-imports */
// Recover one known, already-paid batch after reviewing the changed 24/7 notation.
const fs = require('node:fs');
const {extract} = require('./extrair-servicos-dados.cjs');
const base = '.translation-work/site/servicos-dados-fr-';
const rejectedFile = base + 'rejected.json';
const checkpointFile = base + 'checkpoint.json';
const archive = base + 'recovered-24-7.json';
const lock = '.translation-work/site/servicos-dados.lock';
const source = extract(fs.readFileSync('src/app/servicos/page.tsx','utf8'));
const rejected = JSON.parse(fs.readFileSync(rejectedFile,'utf8'));
const checkpoint = JSON.parse(fs.readFileSync(checkpointFile,'utf8'));
if (fs.existsSync(archive) || rejected.locale !== 'fr' || checkpoint.locale !== 'fr' ||
    rejected.sourceSha256 !== source.sourceSha256 || checkpoint.sourceSha256 !== source.sourceSha256 ||
    JSON.stringify(rejected.invalid) !== JSON.stringify(['techCards.2.text'])) throw new Error('Unexpected recovery state');
const expected = source.segments.slice(checkpoint.segments.length,checkpoint.segments.length + rejected.batch.length);
if (expected.length !== rejected.batch.length || expected.some((s,i) => s.id !== rejected.batch[i].id || s.text !== rejected.batch[i].text) ||
    rejected.segments.length !== expected.length || rejected.segments.some((s,i) => s.id !== expected[i].id || typeof s.text !== 'string')) throw new Error('Batch mismatch');
const recovered = rejected.segments.map(segment => segment.id === 'techCards.2.text'
  ? {...segment,text:segment.text.replace('24h/24, 7j/7','24/7')} : segment);
if (recovered.some((s,i) => !s.text.trim() || JSON.stringify(s.text.match(/\d+/g)||[]) !== JSON.stringify(expected[i].text.match(/\d+/g)||[]))) throw new Error('Number mismatch');
const fd = fs.openSync(lock,'wx');
try {
  const tmp = checkpointFile + '.tmp';
  fs.writeFileSync(tmp,JSON.stringify({...checkpoint,segments:[...checkpoint.segments,...recovered]},null,2)+'\n',{flag:'wx'});
  fs.renameSync(tmp,checkpointFile);
  fs.renameSync(rejectedFile,archive);
  console.log('Recovered paid batch with 24/7 notation; still requires review.');
} finally { fs.closeSync(fd); fs.unlinkSync(lock); }
