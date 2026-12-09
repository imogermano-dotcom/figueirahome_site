/* eslint-disable @typescript-eslint/no-require-imports */
// Generates the prototype's trainer-bio module from the reviewed:false drafts.
// Fails if the Portuguese source changed since the drafts were generated.
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
process.chdir(path.resolve(__dirname, '../..'));

const source = fs.readFileSync('.tmp-i18n-prototype/src/components/recruitment/trainers.tsx', 'utf8');
const bios = [...source.matchAll(/bio: "([^"]*)"/g)].map((m, i) => ({ id: `formador.${i}`, text: m[1] }));
if (bios.length !== 8) throw new Error('Trainer source changed');
const sha = crypto.createHash('sha256').update(JSON.stringify(bios)).digest('hex');

const output = {};
for (const locale of ['en', 'fr']) {
  const draft = JSON.parse(fs.readFileSync(`src/content/site-translations/recrutamento-formadores-${locale}.json`, 'utf8'));
  if (draft.locale !== locale || draft.reviewed !== false || draft.sourceSha256 !== sha) throw new Error('Trainer draft is stale or invalid');
  if (draft.segments.length !== 8 || draft.segments.some((s, i) => s.id !== bios[i].id || !s.text.trim())) throw new Error('Trainer draft is incomplete');
  output[locale] = draft.segments.map(s => s.text);
}
const code = `// Generated preview: trainer biographies require review.\nexport const trainerBios = ${JSON.stringify(output, null, 2)} as const;\n`;
const file = '.tmp-i18n-prototype/src/lib/recruitment-trainers-preview.ts';
if (process.argv.includes('--write')) fs.writeFileSync(file, code);
else if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== code) throw new Error('Trainer preview is stale');
console.log('Trainer preview: current');
