"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronLeft, Mail, Send, Sparkles } from "lucide-react";
import { useState } from "react";
import { recruitmentQuestions, scoreRecruitmentAnswers } from "@/lib/recruitment";
import { trackLead } from "@/lib/track";
import { localizedPath, type Locale } from "@/lib/i18n";
import type { RecruitmentDict } from "@/i18n/pt/recruitment";

type QuizState = "questions" | "result";
type FormState = "idle" | "sending" | "success" | "error";

const TIME_OPTIONS = ["Manhã (9h-13h)", "Tarde (14h-18h)", "Fim de dia (após 18h)", "Qualquer horário"];

const TIER_MIN = [24, 18, 12, 0];

export function RecruitmentQuiz({ t, locale }: { t: RecruitmentDict["quiz"]; locale: Locale }) {
  const [quizState, setQuizState] = useState<QuizState>("questions");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>(Array(recruitmentQuestions.length).fill(-1));
  const [reportState, setReportState] = useState<FormState>("idle");
  const question = t.questions[current];
  const progressPct = Math.round(((current + (answers[current] >= 0 ? 1 : 0)) / recruitmentQuestions.length) * 100);

  function choose(optionIndex: number) {
    const next = [...answers];
    next[current] = optionIndex;
    setAnswers(next);
    window.setTimeout(() => {
      if (current < recruitmentQuestions.length - 1) setCurrent(current + 1);
      else {
        const { score, level } = scoreRecruitmentAnswers(next);
        try { localStorage.setItem("quiz_perfil", JSON.stringify({ answers: next, score, level, ts: Date.now() })); } catch { /* localStorage indisponível — quiz continua a funcionar sem persistência */ }
        setQuizState("result");
      }
    }, 220);
  }

  function restart() {
    setAnswers(Array(recruitmentQuestions.length).fill(-1));
    setCurrent(0);
    setQuizState("questions");
    setReportState("idle");
  }

  function goToForm() {
    document.getElementById("formulario")?.scrollIntoView({ behavior: "smooth" });
  }

  async function sendReport(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!finalAnswers) return;
    const form = new FormData(event.currentTarget);
    const name = String(form.get("report_name") || "").trim() || "Visitante";
    const email = String(form.get("report_email") || "").trim();
    setReportState("sending");
    const breakdown = finalAnswers.map((answerIndex, index) => {
      const q = recruitmentQuestions[index];
      const option = q.options[answerIndex];
      return { pergunta: q.text, dimensao: q.measures, resposta: option.label, pontos: option.points };
    });
    const response = await fetch("/api/quiz-report", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({
      name, email, score, level, breakdown, privacy_consent: form.get("report_privacy_consent") === "on"
    }) });
    setReportState(response.ok ? "success" : "error");
  }

  const finalAnswers = answers.every((a) => a >= 0) ? answers : null;
  const { score, level } = finalAnswers ? scoreRecruitmentAnswers(finalAnswers) : { score: 0, level: "menos_alinhado" as const };
  const tier = t.tiers[TIER_MIN.findIndex((min) => score >= min)];

  return (
    <section id="quiz" className="bg-[var(--r-bg)] py-20 lg:py-28">
      <div className="container mx-auto max-w-3xl px-6">
        <div className="text-center">
          <span className="text-sm font-bold uppercase tracking-wider text-[var(--r-accent-fg)]">{t.eyebrow}</span>
          <h2 className="mt-3 text-3xl font-extrabold text-[var(--r-primary)] sm:text-4xl lg:text-5xl">{t.title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-[var(--r-muted-fg)]">{t.intro}</p>
          <p className="mt-2 text-xs font-bold uppercase tracking-wider text-[var(--r-accent-fg)]">{t.timing}</p>
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl bg-[var(--r-card)] shadow-[var(--r-shadow-elegant)]">
          {quizState === "questions" ? (
            <>
              <div className="flex items-center justify-between gap-4 px-8 pt-7 text-xs font-bold uppercase tracking-wider text-[var(--r-muted-fg)]">
                <span>{`${t.question} `}{current + 1}{` ${t.of} `}{recruitmentQuestions.length}</span>
                <span>{progressPct}%</span>
              </div>
              <div className="mx-8 mt-3 h-1.5 overflow-hidden rounded-full bg-[var(--r-border)]"><div className="h-full rounded-full bg-[var(--r-gradient-gold)] transition-all duration-300" style={{ background: "var(--r-gradient-gold)", width: `${progressPct}%` }} /></div>
              <div className="px-8 py-9">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--r-accent-fg)]">{question.measures}</p>
                <h3 className="mt-3 text-xl font-extrabold leading-snug text-[var(--r-primary)] sm:text-2xl">{question.text}</h3>
                <div className="mt-7 grid gap-3">
                  {question.options.map((option, index) => (
                    <button key={option} type="button" onClick={() => choose(index)} className="flex items-center justify-between gap-4 rounded-xl border border-[var(--r-border)] bg-white px-5 py-4 text-left text-sm font-semibold text-[var(--r-fg)] transition hover:border-[var(--r-accent)] hover:bg-[var(--r-accent)]/10">
                      {option}
                      <ArrowRight size={17} className="shrink-0 text-[var(--r-accent-fg)]" />
                    </button>
                  ))}
                </div>
                {current > 0 && <button type="button" onClick={() => setCurrent(current - 1)} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[var(--r-primary)]"><ChevronLeft size={16} />{` ${t.previous}`}</button>}
              </div>
            </>
          ) : (
            <div className="px-8 py-10 text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--r-accent)] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[var(--r-accent-fg)]"><Sparkles size={14} />{` ${t.result}`}</span>
              <h3 className="mt-5 text-2xl font-extrabold text-[var(--r-primary)] sm:text-3xl">{tier.title}</h3>
              <div className="mt-6 flex items-baseline justify-center gap-2">
                <span className="text-5xl font-extrabold text-[var(--r-accent-fg)]">{score}</span>
                <span className="text-sm font-semibold text-[var(--r-muted-fg)]">{t.points}</span>
              </div>
              <div className="mx-auto mt-4 h-2 max-w-sm overflow-hidden rounded-full bg-[var(--r-border)]"><div className="h-full rounded-full" style={{ background: "var(--r-gradient-gold)", width: `${Math.round((score / 30) * 100)}%` }} /></div>
              <p className="mx-auto mt-6 max-w-xl text-[var(--r-muted-fg)]">{tier.body}</p>

              <div className="mx-auto mt-8 max-w-md rounded-xl border border-[var(--r-accent)]/40 bg-[var(--r-accent)]/10 p-6 text-left">
                {reportState === "success" ? (
                  <div>
                    <p className="flex items-center gap-2 text-sm font-bold text-[var(--r-primary)]"><CheckCircle2 size={18} className="text-[var(--r-accent-fg)]" />{` ${t.reportSent}`}</p>
                    <p className="mt-2 text-xs text-[var(--r-muted-fg)]">{t.reportSpam}</p>
                  </div>
                ) : (
                  <form onSubmit={sendReport} className="grid gap-3">
                    <p className="flex items-center gap-2 text-sm font-bold text-[var(--r-primary)]"><Mail size={16} className="text-[var(--r-accent-fg)]" />{` ${t.reportTitle}`}</p>
                    <p className="text-xs text-[var(--r-muted-fg)]">{t.reportIntro}</p>
                    {t.reportLanguage && <p className="text-xs font-semibold text-[var(--r-primary)]">{t.reportLanguage}</p>}
                    <label className="grid gap-1 text-xs font-bold text-[var(--r-primary)]">{t.name}<input name="report_name" placeholder={t.namePlaceholder} className="rounded-lg border border-[var(--r-border)] bg-white px-4 py-2.5 text-sm font-normal text-[var(--r-fg)]" /></label>
                    <label className="grid gap-1 text-xs font-bold text-[var(--r-primary)]">{t.email}<input name="report_email" type="email" required placeholder={t.emailPlaceholder} className="rounded-lg border border-[var(--r-border)] bg-white px-4 py-2.5 text-sm font-normal text-[var(--r-fg)]" /></label>
                    <label className="flex items-start gap-2 text-xs text-[var(--r-muted-fg)]"><input name="report_privacy_consent" type="checkbox" required className="mt-0.5 accent-[var(--r-accent)]" />{` ${t.reportConsent[0]}`}<Link href={localizedPath("/politica-privacidade", locale)} target="_blank" className="font-bold text-[var(--r-primary)] underline">{t.reportConsent[1]}</Link>{t.reportConsent[2]}</label>
                    {reportState === "error" && <p className="text-xs font-bold text-red-700">{t.reportError}</p>}
                    <button type="submit" disabled={reportState === "sending"} className="mt-1 inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-[var(--r-accent-fg)] shadow-[var(--r-shadow-gold)] transition hover:opacity-90 disabled:opacity-60" style={{ background: "var(--r-gradient-gold)" }}><Send size={15} /> {reportState === "sending" ? t.sending : t.sendReport}</button>
                  </form>
                )}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <button type="button" onClick={goToForm} className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-[var(--r-accent-fg)] shadow-[var(--r-shadow-gold)] transition hover:opacity-90" style={{ background: "var(--r-gradient-gold)" }}>{tier.cta} <ArrowRight size={16} /></button>
                <button type="button" onClick={restart} className="rounded-full border border-[var(--r-border)] bg-white px-6 py-3 text-sm font-bold text-[var(--r-primary)] transition hover:border-[var(--r-accent)] hover:bg-[var(--r-accent)]">{t.restart}</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function RecruitmentLeadForm({ t, locale }: { t: RecruitmentDict["form"]; locale: Locale }) {
  const [state, setState] = useState<FormState>("idle");
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setState("sending"); setError("");
    let quizAnswers: number[] | null = null;
    try {
      const saved = localStorage.getItem("quiz_perfil");
      if (saved) quizAnswers = JSON.parse(saved).answers ?? null;
    } catch { /* localStorage indisponível ou dados corrompidos — candidatura segue sem quiz associado */ }
    const response = await fetch("/api/recrutamento", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({
      name: String(form.get("name") || ""), email: String(form.get("email") || ""), phone: String(form.get("phone") || ""),
      location: String(form.get("location") || ""), professional_situation: String(form.get("professional_situation") || ""),
      motivation: String(form.get("motivation") || ""), contact_preference: String(form.get("contact_preference") || TIME_OPTIONS[3]),
      whatsapp_consent: form.get("whatsapp_consent") === "on", privacy_consent: form.get("privacy_consent") === "on", website: String(form.get("website") || ""), answers: quizAnswers
    }) });
    if (response.ok) { setState("success"); trackLead(); } else { setState("idle"); setError(t.error); }
  }

  return (
    <section id="formulario" className="bg-[var(--r-secondary)] py-20 lg:py-28">
      <div className="container mx-auto max-w-2xl px-6">
        <div className="text-center">
          <span className="text-sm font-bold uppercase tracking-wider text-[var(--r-accent-fg)]">{t.eyebrow}</span>
          <h2 className="mt-3 text-3xl font-extrabold text-[var(--r-primary)] sm:text-4xl">{t.title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-[var(--r-muted-fg)]">{t.intro}</p>
          <ul className="mx-auto mt-6 grid max-w-md gap-2 text-left text-sm font-semibold text-[var(--r-muted-fg)]">
            <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[var(--r-accent-fg)]" />{` ${t.perks[0]}`}</li>
            <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[var(--r-accent-fg)]" />{` ${t.perks[1]}`}</li>
            <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[var(--r-accent-fg)]" />{` ${t.perks[2]}`}</li>
          </ul>
        </div>

        {state === "success" ? (
          <div className="mt-10 grid justify-items-center gap-4 rounded-2xl bg-[var(--r-card)] p-12 text-center shadow-[var(--r-shadow-elegant)]">
            <CheckCircle2 size={40} className="text-[var(--r-accent-fg)]" />
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--r-accent-fg)]">{t.successEyebrow}</p>
            <h3 className="text-2xl font-extrabold text-[var(--r-primary)]">{t.successTitle}</h3>
            <p className="max-w-md text-[var(--r-muted-fg)]">{t.successBody}</p>
            <Link href={localizedPath("/", locale)} className="mt-2 inline-flex items-center gap-2 rounded-full bg-[var(--r-primary)] px-6 py-3 text-sm font-bold text-[var(--r-primary-fg)]">{`${t.home} `}<ArrowRight size={16} /></Link>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-10 grid gap-4 rounded-2xl bg-[var(--r-card)] p-8 shadow-[var(--r-shadow-elegant)]">
            <input className="hidden" name="website" tabIndex={-1} autoComplete="off" />
            <div className="grid gap-4 md:grid-cols-2">
              <label className="grid gap-1.5 text-sm font-bold text-[var(--r-primary)]">{t.name}<input name="name" required minLength={2} className="rounded-lg border border-[var(--r-border)] px-4 py-2.5 font-normal text-[var(--r-fg)]" /></label>
              <label className="grid gap-1.5 text-sm font-bold text-[var(--r-primary)]">{t.phone}<input name="phone" inputMode="tel" required minLength={6} className="rounded-lg border border-[var(--r-border)] px-4 py-2.5 font-normal text-[var(--r-fg)]" /></label>
              <label className="grid gap-1.5 text-sm font-bold text-[var(--r-primary)]">{t.email}<input name="email" type="email" required className="rounded-lg border border-[var(--r-border)] px-4 py-2.5 font-normal text-[var(--r-fg)]" /></label>
              <label className="grid gap-1.5 text-sm font-bold text-[var(--r-primary)]">{t.location}<input name="location" required className="rounded-lg border border-[var(--r-border)] px-4 py-2.5 font-normal text-[var(--r-fg)]" /></label>
            </div>
            <label className="grid gap-1.5 text-sm font-bold text-[var(--r-primary)]">{t.situation}<input name="professional_situation" placeholder={t.situationPlaceholder} className="rounded-lg border border-[var(--r-border)] px-4 py-2.5 font-normal text-[var(--r-fg)]" /></label>
            <label className="grid gap-1.5 text-sm font-bold text-[var(--r-primary)]">{t.motivation}<textarea name="motivation" rows={4} required minLength={12} className="resize-none rounded-lg border border-[var(--r-border)] px-4 py-2.5 font-normal text-[var(--r-fg)]" /></label>
            <label className="grid gap-1.5 text-sm font-bold text-[var(--r-primary)]">{t.time}
              <select name="contact_preference" defaultValue={TIME_OPTIONS[3]} className="rounded-lg border border-[var(--r-border)] px-4 py-2.5 font-normal text-[var(--r-fg)]">
                {TIME_OPTIONS.map((option, i) => <option key={option} value={option}>{t.timeOptions[i]}</option>)}
              </select>
            </label>
            <label className="flex items-start gap-2.5 text-sm text-[var(--r-muted-fg)]"><input name="whatsapp_consent" type="checkbox" className="mt-1 accent-[var(--r-accent)]" />{` ${t.whatsapp}`}</label>
            <label className="flex items-start gap-2.5 text-sm text-[var(--r-muted-fg)]"><input name="privacy_consent" type="checkbox" required className="mt-1 accent-[var(--r-accent)]" />{` ${t.consent[0]}`}<Link href={localizedPath("/politica-privacidade", locale)} target="_blank" className="font-bold text-[var(--r-primary)] underline">{t.consent[1]}</Link>{t.consent[2]}</label>
            {error && <p className="text-sm font-bold text-red-700">{error}</p>}
            <button type="submit" disabled={state === "sending"} className="mt-2 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-[var(--r-accent-fg)] shadow-[var(--r-shadow-gold)] transition hover:opacity-90 disabled:opacity-60" style={{ background: "var(--r-gradient-gold)" }}>
              <Send size={16} /> {state === "sending" ? t.sending : t.submit}
            </button>
            <p className="text-xs text-[var(--r-muted-fg)]">{t.disclaimer}</p>
          </form>
        )}
      </div>
    </section>
  );
}
