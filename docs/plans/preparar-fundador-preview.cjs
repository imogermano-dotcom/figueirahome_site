/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('node:fs');
const path = require('node:path');
const inline = require('./extrair-servicos-inline.cjs');
process.chdir(path.resolve(__dirname, '../..'));
const source = fs.readFileSync('src/app/recrutamento/page.tsx', 'utf8');
const options = { decodeEntities:true, filter:item => { const n = Number(item.id.split('.')[1]); return n >= 49 && n <= 68; } };
const selected = inline.extract(source, options);
if (selected.segments.length !== 20 || !source.includes('>Miguel Germano</p>')) throw new Error('Founder source changed');
const output = {};
for (const locale of ['en', 'fr']) {
  const draft = JSON.parse(fs.readFileSync(`src/content/site-translations/recrutamento-fundador-${locale}.json`, 'utf8'));
  if (draft.locale !== locale || draft.reviewed !== false) throw new Error('Invalid founder draft');
  inline.apply(source, draft, options);
  if (selected.segments.some(item => item.marks.length)) throw new Error('Founder markup requires review');
  output[locale] = draft.segments.map((item, index) => ({ text:item.text, kind:index === 0 ? 'role' : index === 1 ? 'heading' : [5, 9, 14].includes(index) ? 'subheading' : 'paragraph' }));
}
const code = `// Generated preview: founder translation requires review.\nexport const founderMessage = ${JSON.stringify(output, null, 2)} as const;\n`;
const file = '.tmp-i18n-prototype/src/lib/recruitment-founder-preview.ts';
if (process.argv.includes('--write')) fs.writeFileSync(file, code);
else if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== code) throw new Error('Founder preview is stale');
console.log('Founder preview: current');
