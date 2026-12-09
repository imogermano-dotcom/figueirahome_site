/* eslint-disable @typescript-eslint/no-require-imports */
// Draft-only preview; verifies that translations still match the source.
const fs = require('node:fs');
const path = require('node:path');
const inline = require('./extrair-servicos-inline.cjs');
process.chdir(path.resolve(__dirname, '../..'));
const source = fs.readFileSync('src/app/recrutamento/page.tsx', 'utf8');
const ids = Array.from({length:10}, (_, i) => `segment.${i + 3}`);
const options = {decodeEntities:true, filter:item => ids.includes(item.id)};
const result = {};
for (const locale of ['en', 'fr']) {
  const draft = JSON.parse(fs.readFileSync(`src/content/site-translations/recrutamento-introducao-${locale}.json`, 'utf8'));
  if (draft.locale !== locale || draft.reviewed !== false || draft.segments?.length !== ids.length) throw new Error('Invalid recruitment introduction');
  inline.apply(source, draft, options);
  const values = Object.fromEntries(draft.segments.map(({id,text}) => [id, text.replace(/⟦0⟧/g, '\n').replace(/⟦\/?\d+⟧/g, '')]));
  if (ids.some((id) => !values[id] || /[⟦⟧]/.test(values[id]))) throw new Error('Invalid introduction text');
  result[locale] = ids.map((id) => values[id]);
}
const file = '.tmp-i18n-prototype/src/lib/recruitment-introduction-preview.ts';
const code = `// Generated review-only translation; source claims require review.\nexport const recruitmentIntroduction = ${JSON.stringify(result, null, 2)} as const;\n`;
if (process.argv.includes('--write')) fs.writeFileSync(file, code);
else if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== code) throw new Error('Recruitment introduction preview is stale');
console.log('Recruitment introduction preview: current');
