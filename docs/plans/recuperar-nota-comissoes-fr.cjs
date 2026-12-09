/* eslint-disable @typescript-eslint/no-require-imports */
// Recover the paid response only after checking the exact rejected wording.
const fs = require('node:fs');
const inline = require('./extrair-servicos-inline.cjs');
const source = fs.readFileSync('src/app/recrutamento/page.tsx', 'utf8');
const path = '.translation-work/site/comissoes-nota-fr-rejected.json';
const rejected = JSON.parse(fs.readFileSync(path, 'utf8'));
const original = 'Réinitialisation annuelle — le chiffre d’affaires est comptabilisé à partir de la date anniversaire de votre contrat. À chaque anniversaire, le compteur est réinitialisé : la première année, vous commencez à 40 % ; à partir de la 2e année, vous commencez directement à 50 %. Les montants des frais peuvent être révisés en fonction des évolutions des tarifs pratiqués par les portails immobiliers ou par d’autres prestataires de services inclus.';
// Apostrophes are normalised only for comparing the rejected response.
const actual = rejected.segments?.[0]?.text;
if (rejected.locale !== 'fr' || rejected.segments?.length !== 1 || typeof actual !== 'string' || actual.replace(/'/g, '’') !== original || rejected.invalid?.length !== 1) throw new Error('Unexpected rejected candidate');
const text = actual.replace('votre contrat', 'ton contrat').replace('la première année, vous commencez', 'la 1re année, tu commences').replace('vous commencez directement', 'tu commences directement');
const candidate = { locale:'fr', sourceSha256:rejected.sourceSha256, segments:[{ id:rejected.segments[0].id, text }], reviewed:false };
inline.apply(source, candidate, { filter:item => item.text.startsWith('Reset anual') });
const output = 'src/content/site-translations/comissoes-nota-fr.json';
if (process.argv.includes('--write')) fs.writeFileSync(output, JSON.stringify(candidate, null, 2) + '\n', { flag:'wx' });
console.log('French commission note: validated as unreviewed draft');
