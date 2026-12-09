// The isolated preview must be rebuilt when the published services source changes.
const fs = require('node:fs');
const crypto = require('node:crypto');
const source = fs.readFileSync('../src/app/servicos/page.tsx');
const actual = crypto.createHash('sha256').update(source).digest('hex');
const expected = fs.readFileSync('services-source.sha256', 'utf8').trim();
if (!/^[a-f0-9]{64}$/.test(expected) || actual !== expected) {
  throw new Error('Services source changed; update the isolated preview before building.');
}
console.log('Services source: current');
const linked = JSON.parse(fs.readFileSync('services-linked-source.json','utf8'));
for (const [file, expectedHash] of Object.entries(linked)) {
  const hash=crypto.createHash('sha256').update(fs.readFileSync('../'+file)).digest('hex');
  if (!/^[a-f0-9]{64}$/.test(expectedHash) || hash !== expectedHash) throw new Error(`Services component changed: ${file}`);
}
console.log('Services component sources: current');
