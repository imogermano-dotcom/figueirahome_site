const fs = require('node:fs');
const crypto = require('node:crypto');
process.chdir(__dirname);
const hash = (file) => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const original = hash('../src/app/empreendimentos/page.tsx');
if (hash('src/app/(pt)/empreendimentos/page.tsx') !== original) throw new Error('Portuguese developments page differs from source');
for (const locale of ['en','fr']) {
  const source = fs.readFileSync(`../src/content/site-translations/empreendimentos-${locale}.json`, 'utf8');
  const candidate = JSON.parse(source);
  if (fs.readFileSync(`src/content/site-translations/empreendimentos-${locale}.json`, 'utf8') !== source || candidate.locale !== locale || candidate.sourceSha256 !== original || candidate.reviewed !== false || !Array.isArray(candidate.segments) || candidate.segments.length !== 2 || candidate.segments.some((item, index) => item.id !== `text.${index}` || typeof item.text !== 'string' || !item.text.trim())) throw new Error('Developments translation is stale or invalid');
}
console.log('Developments source and drafts: current');
