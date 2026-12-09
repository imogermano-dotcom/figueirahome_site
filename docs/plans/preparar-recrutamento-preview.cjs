/* eslint-disable @typescript-eslint/no-require-imports */
// Preview only. Validate every draft against the source before emitting TS.
const fs = require('node:fs');
const path = require('node:path');
const { apply } = require('./extrair-recrutamento-dados.cjs');
process.chdir(path.resolve(__dirname, '../..'));
const source = fs.readFileSync('src/app/recrutamento/page.tsx', 'utf8');
const output = {};
const groups = {
  fitReasons: { count:5, fields:[1, 2] },
  differentiators: { count:5, fields:[1, 2] },
  trainingModules: { count:11, fields:[1] },
  academyTopics: { count:12, fields:[] },
  benefits: { count:6, fields:[0, 1] },
  howWeWork: { count:6, fields:[1, 2] },
  processSteps: { count:4, fields:[1, 2] },
  commonDoubts: { count:5, fields:[0, 1] },
  faqs: { count:6, fields:[0, 1] },
};
for (const locale of ['en', 'fr']) {
  const draft = JSON.parse(fs.readFileSync(`src/content/site-translations/recrutamento-dados-${locale}.json`, 'utf8'));
  if (draft.locale !== locale || draft.reviewed !== false) throw new Error('Invalid recruitment draft');
  apply(source, draft);
  output[locale] = {};
  for (const [name, group] of Object.entries(groups)) {
    const rows = [];
    for (let i = 0; i < group.count; i++) {
      const title = draft.segments.find(item => item.id === (group.fields.length ? `${name}.${i}.${group.fields[0]}` : `${name}.${i}`));
      const text = group.fields.length === 2 ? draft.segments.find(item => item.id === `${name}.${i}.${group.fields[1]}`) : null;
      if (!title || (group.fields.length === 2 && !text)) throw new Error(`Missing recruitment row: ${name}.${i}`);
      rows.push({ title: title.text, text: text?.text ?? '' });
    }
    output[locale][name] = rows;
  }
}
const code = `// Generated preview. Drafts require editorial review.\nexport const recruitmentContent = ${JSON.stringify(output, null, 2)} as const;\n`;
const file = '.tmp-i18n-prototype/src/lib/recruitment-reasons-preview.ts';
if (process.argv.includes('--write')) fs.writeFileSync(file, code);
else if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== code) throw new Error('Recruitment preview is stale');
console.log('Recruitment reasons preview: current');
