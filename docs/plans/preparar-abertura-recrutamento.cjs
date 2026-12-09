/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('node:fs');
const path = require('node:path');
const inline = require('./extrair-servicos-inline.cjs');
process.chdir(path.resolve(__dirname, '../..'));
const source = fs.readFileSync('src/app/recrutamento/page.tsx', 'utf8');
const ids = ['segment.0','segment.1','segment.2','segment.39','segment.40','segment.42','segment.44'];
const options = { decodeEntities:true, filter:item => ids.includes(item.id) };
const sourceData = inline.extract(source, { decodeEntities:true });
const numbers = ['segment.41','segment.43'].map(id => sourceData.segments.find(item => item.id === id)?.text);
const year = /Caso real · (\d{4})/.exec(source)?.[1];
const sourceDealLabel = sourceData.segments.find(item => item.id === 'segment.42')?.text;
if (!year || !sourceDealLabel?.includes(year) || numbers.length !== 2 || !/^\d+$/.test(numbers[0] || '') || !/^~[\d.]+€$/.test(numbers[1] || '')) throw new Error('Case values require review');
const result = {};
for (const locale of ['en','fr']) {
  const draft = JSON.parse(fs.readFileSync(`src/content/site-translations/recrutamento-abertura-${locale}.json`, 'utf8'));
  if (draft.locale !== locale || draft.reviewed !== false) throw new Error('Invalid recruitment opening');
  inline.apply(source, draft, options);
  const translated = Object.fromEntries(draft.segments.map(item => [item.id, item.text.replace(/⟦\/?\d+⟧/g, '')]));
  if (ids.some(id => !translated[id] || /[⟦⟧]/.test(translated[id]))) throw new Error('Invalid opening content');
  result[locale] = { title:translated['segment.0'], intro:translated['segment.1'], timing:translated['segment.2'], caseHeading:translated['segment.39'], caseText:translated['segment.40'], dealsLabel:translated['segment.42'], turnoverLabel:translated['segment.44'], year, deals:numbers[0], turnover:numbers[1] };
}
const code = `// Generated preview: case claims and translations require review.\nexport const recruitmentOpening = ${JSON.stringify(result, null, 2)} as const;\n`;
const file = '.tmp-i18n-prototype/src/lib/recruitment-opening-preview.ts';
if (process.argv.includes('--write')) fs.writeFileSync(file, code);
else if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== code) throw new Error('Recruitment opening preview is stale');
console.log('Recruitment opening preview: current');
