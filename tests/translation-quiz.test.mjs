import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';
const compile = (s) => ts.transpileModule(s, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const url = (s) => `data:text/javascript;base64,${Buffer.from(s).toString('base64')}`;
const contract = url(compile(await readFile('src/lib/translation-contract.ts', 'utf8')));
const recruitment = url(compile(await readFile('src/lib/recruitment.ts', 'utf8')));
const code = compile(await readFile('src/lib/translation-quiz.ts', 'utf8')).replace('./recruitment"', `${recruitment}"`).replace('./translation-contract"', `${contract}"`);
const { applyQuizDraft } = await import(url(code));
const { recruitmentQuestions, scoreRecruitmentAnswers } = await import(recruitment);

for (const locale of ['en','fr']) test(`${locale}: draft retains answer order and scoring`, async () => {
  const candidate = JSON.parse(await readFile(`src/content/quiz/${locale}.json`, 'utf8'));
  const result = await applyQuizDraft(locale, candidate);
  assert.equal(result.reviewed, false);
  assert.equal(result.questions.length, recruitmentQuestions.length);
  for (let i = 0; i < result.questions.length; i++) {
    assert.deepEqual(result.questions[i].options.map((option) => option.points), recruitmentQuestions[i].options.map((option) => option.points));
  }
  const answers = result.questions.map((_, i) => i % 4);
  assert.equal(result.questions.reduce((sum, question, i) => sum + question.options[answers[i]].points, 0), scoreRecruitmentAnswers(answers).score);
  assert.equal(await applyQuizDraft(locale, { ...candidate, sourceHash:'0'.repeat(64) }), null);
  assert.equal(await applyQuizDraft(locale === 'en' ? 'fr' : 'en', candidate), null);
  const invalid = structuredClone(candidate);
  invalid.questions[0].options.reverse();
  assert.equal(await applyQuizDraft(locale, invalid), null);
});
