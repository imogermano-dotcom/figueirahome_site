/* eslint-disable @typescript-eslint/no-require-imports */
// Review-only preview; preserve line breaks from trusted source markup.
const fs = require('node:fs');
const path = require('node:path');
const inline = require('./extrair-servicos-inline.cjs');
process.chdir(path.resolve(__dirname, '../..'));
const source = fs.readFileSync('src/app/recrutamento/page.tsx', 'utf8');
const ids = [21,22,23,24,25,32,33,34,35,37,38,70].map((n) => `segment.${n}`);
const options = {decodeEntities:true, filter:item => ids.includes(item.id)};
const extracted = inline.extract(source, options);
const result = {};
for (const locale of ['en','fr']) {
  const draft = JSON.parse(fs.readFileSync(`src/content/site-translations/recrutamento-formacao-${locale}.json`, 'utf8'));
  if (draft.locale !== locale || draft.reviewed !== false || draft.segments?.length !== ids.length) throw new Error('Invalid training draft');
  inline.apply(source, draft, options);
  const translated = {};
  for (const segment of draft.segments) {
    const original = extracted.segments.find((item) => item.id === segment.id);
    if (!original) throw new Error('Missing source segment');
    let value = segment.text;
    original.marks.forEach((mark, index) => { if (mark.tag === 'br') value = value.replace(`⟦${index}⟧`, '\n'); });
    value = value.replace(/⟦\/?\d+⟧/g, '');
    if (!value || /[⟦⟧]/.test(value)) throw new Error('Invalid translated segment');
    translated[segment.id] = value;
  }
  if (ids.some((id) => !translated[id])) throw new Error('Missing translated segment');
  result[locale] = translated;
}
const file = '.tmp-i18n-prototype/src/lib/recruitment-training-preview.ts';
const code = `// Generated review-only translation; claims require review.\nexport const recruitmentTraining = ${JSON.stringify(result, null, 2)} as const;\n`;
if (process.argv.includes('--write')) fs.writeFileSync(file, code);
else if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== code) throw new Error('Recruitment training preview is stale');
console.log('Recruitment training preview: current');
