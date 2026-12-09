import { LocalizedRecruitment } from "@/components/localized-recruitment";
import { VideoFooter } from "@/components/video-footer";
import { recruitmentQuestions } from "@/lib/recruitment";
import { getQuizDraft } from "@/lib/translation-quiz";

export async function LocalizedRecruitmentPage({ locale }: { locale:"en" | "fr" }) {
  const draft = await getQuizDraft(locale);
  const questions = draft?.questions ?? recruitmentQuestions.map((question) => ({ text:question.text, options:question.options.map((option) => ({ label:option.label, points:option.points })) }));
  return <><LocalizedRecruitment locale={locale} questions={questions} translated={!!draft} /><VideoFooter /></>;
}
