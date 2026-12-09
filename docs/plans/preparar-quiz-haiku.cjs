/* eslint-disable @typescript-eslint/no-require-imports */
// Reuse existing paid test output; no model or external calls.
const fs = require('node:fs');
const crypto = require('node:crypto');
const { recruitmentQuestions } = require('../../src/lib/recruitment.ts');
const original = require('./amostra-haiku-alargada-resultados.json');
const corrected = require('./amostra-haiku-quiz-correcao.json');
const source = recruitmentQuestions.flatMap((item, index) => [
  { id:`q${index + 1}`, text:item.text },
  ...item.options.map((option, optionIndex) => ({ id:`q${index + 1}o${optionIndex + 1}`, text:option.label })),
]);
const glossaryVersion = 'quiz-v1';
const sourceHash = crypto.createHash('sha256').update(JSON.stringify({ version:1, glossaryVersion, segments:source.map(({id,text}) => [id,text]) })).digest('hex');
function checkSource(batch) {
  for (const item of batch.questions) {
    const match = /^q([1-9][0-9]*)$/.exec(item.id);
    const i = match ? Number(match[1]) - 1 : -1;
    const current = recruitmentQuestions[i];
    if (!current || item.question !== current.text || item.options.length !== current.options.length ||
        item.options.some((option, j) => option.id !== `${item.id}o${j + 1}` || option.text !== current.options[j].label)) throw new Error('Quiz source changed; sample cannot be reused');
  }
}
checkSource(original);
checkSource(corrected);
if (original.questions.length !== recruitmentQuestions.length || corrected.questions.length !== 2) throw new Error('Incomplete source samples');
for (const locale of ['en','fr']) {
  const first = original.runs.find((run) => run.locale === locale);
  const correction = corrected.runs.find((run) => run.locale === locale);
  if (!first || !correction || first.stop_reason !== 'end_turn' || correction.stop_reason !== 'end_turn') throw new Error('Incomplete model output');
  const questions = JSON.parse(first.content).questions;
  const replacements = JSON.parse(correction.content).questions;
  if (!Array.isArray(questions) || questions.length !== recruitmentQuestions.length || !Array.isArray(replacements) || replacements.length !== 2) throw new Error('Invalid model output');
  const byId = new Map(replacements.map((item) => [item.id, item]));
  if (!byId.has('q8') || !byId.has('q9') || byId.size !== 2) throw new Error('Unexpected corrections');
  const result = questions.map((item) => byId.get(item.id) || item);
  for (let i = 0; i < result.length; i++) {
    const question = result[i];
    if (question.id !== `q${i + 1}` || typeof question.question !== 'string' || !question.question.trim() ||
        !Array.isArray(question.options) || question.options.length !== recruitmentQuestions[i].options.length ||
        question.options.some((option, j) => option.id !== `q${i + 1}o${j + 1}` || typeof option.text !== 'string' || !option.text.trim())) throw new Error('Invalid model output');
  }
  const path = `src/content/quiz/${locale}.json`;
  const output = JSON.stringify({ locale, glossaryVersion, sourceHash, reviewed:false, questions:result }, null, 2) + '\n';
  if (process.argv.includes('--check')) {
    if (!fs.existsSync(path) || fs.readFileSync(path, 'utf8') !== output) throw new Error('Quiz draft differs from test output');
  } else {
    fs.mkdirSync('src/content/quiz', { recursive:true });
    if (fs.existsSync(path)) throw new Error('Quiz draft already exists; refusing to overwrite');
    fs.writeFileSync(path, output, { flag:'wx' });
  }
  console.log(`${locale}: 10 questions and 40 options; human review required`);
}
