// Explicitly marked, temporary legal artifact for local SSR tests only.
const fs = require('node:fs');
const crypto = require('node:crypto');
const file = 'src/content/legal/translations/privacy-en.json';
if (process.argv[2] === 'create') {
  if (fs.readFileSync(file, 'utf8') !== '{"status":"missing"}\n') throw new Error('Unexpected legal artifact');
  const source = JSON.parse(fs.readFileSync('src/content/legal/sources/privacy.json', 'utf8'));
  const glossaryVersion = 'v1';
  const payload = JSON.stringify({ version:1, glossaryVersion, segments:source.segments.map(({id,text}) => [id,text]) });
  const textHash = crypto.createHash('sha256').update(payload).digest('hex');
  const candidate = { kind:'complete', document:'privacy', locale:'en', sourceHash:source.hash, textHash, glossaryVersion, segments:source.segments.map(({id,text}) => ({id,text:`LOCAL TEST ${text}`})) };
  fs.writeFileSync(file, JSON.stringify({ status:'candidate', reviewed:false, fixture:'LOCAL_TEST_ONLY', candidate }) + '\n');
} else if (process.argv[2] === 'remove') {
  const artifact = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (artifact.fixture !== 'LOCAL_TEST_ONLY') throw new Error('Unexpected legal artifact');
  fs.writeFileSync(file, '{"status":"missing"}\n');
} else throw new Error('Expected create or remove');
