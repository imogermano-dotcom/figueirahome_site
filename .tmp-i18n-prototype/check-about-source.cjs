const fs = require('node:fs');
const crypto = require('node:crypto');
process.chdir(__dirname);
const hash = crypto.createHash('sha256').update(fs.readFileSync('../src/app/quem-somos/page.tsx')).digest('hex');
for (const locale of ['en','fr']) {
  const source = fs.readFileSync(`../src/content/site-translations/quem-somos-${locale}.json`, 'utf8');
  const draft = JSON.parse(source);
  if (fs.readFileSync(`src/content/site-translations/quem-somos-${locale}.json`, 'utf8') !== source || draft.locale !== locale || draft.sourceSha256 !== hash || draft.reviewed !== false || !Array.isArray(draft.source) || !Array.isArray(draft.segments) || draft.source.length !== 27 || draft.source.length !== draft.segments.length || draft.source.some((item,index) => item.id !== `text.${index}` || draft.segments[index]?.id !== item.id || typeof draft.segments[index].text !== 'string' || !draft.segments[index].text.trim() || JSON.stringify(item.text.match(/\d+/g) || []) !== JSON.stringify(draft.segments[index].text.match(/\d+/g) || []))) throw new Error('About translation is stale or invalid');
}
console.log('About source and drafts: current');
