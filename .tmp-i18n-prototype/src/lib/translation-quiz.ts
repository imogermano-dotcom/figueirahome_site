import { recruitmentQuestions } from "./recruitment";
import { currentTranslation, type TranslationLocale, type TranslationSegment } from "./translation-contract";

const glossaryVersion = "quiz-v1";
export const quizSourceSegments = (): TranslationSegment[] => recruitmentQuestions.flatMap((question, index) => [
  { id:`q${index + 1}`, text:question.text },
  ...question.options.map((option, optionIndex) => ({ id:`q${index + 1}o${optionIndex + 1}`, text:option.label })),
]);

/** Translate wording only: answer order, points and server scoring stay sourced
 * from recruitmentQuestions. Missing or stale candidates must not be used. */
export async function applyQuizDraft(locale: TranslationLocale, raw: unknown) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const artifact = raw as Record<string, unknown>;
  if (artifact.locale !== locale || artifact.glossaryVersion !== glossaryVersion || typeof artifact.sourceHash !== "string" ||
      typeof artifact.reviewed !== "boolean" || !Array.isArray(artifact.questions) || artifact.questions.length !== recruitmentQuestions.length) return null;
  const segments: TranslationSegment[] = [];
  for (let i = 0; i < artifact.questions.length; i++) {
    const value: unknown = artifact.questions[i];
    if (!value || typeof value !== "object" || Array.isArray(value)) return null;
    const question = value as Record<string, unknown>;
    if (question.id !== `q${i + 1}` || typeof question.question !== "string" || !Array.isArray(question.options) || question.options.length !== recruitmentQuestions[i].options.length) return null;
    segments.push({ id:question.id, text:question.question });
    for (let j = 0; j < question.options.length; j++) {
      const value: unknown = question.options[j];
      if (!value || typeof value !== "object" || Array.isArray(value)) return null;
      const option = value as Record<string, unknown>;
      if (option.id !== `q${i + 1}o${j + 1}` || typeof option.text !== "string") return null;
      segments.push({ id:option.id, text:option.text });
    }
  }
  const validated = await currentTranslation(quizSourceSegments(), locale, glossaryVersion, { locale, glossaryVersion, sourceHash:artifact.sourceHash, segments });
  if (!validated) return null;
  const text = new Map(validated.map((segment) => [segment.id, segment.text]));
  return { reviewed:artifact.reviewed, questions:recruitmentQuestions.map((question, index) => ({
    text:text.get(`q${index + 1}`)!,
    options:question.options.map((option, optionIndex) => ({ label:text.get(`q${index + 1}o${optionIndex + 1}`)!, points:option.points })),
  })) };
}

export async function getQuizDraft(locale: TranslationLocale) {
  const data = locale === "en" ? await import("@/content/quiz/en.json") : await import("@/content/quiz/fr.json");
  return applyQuizDraft(locale, data.default);
}
