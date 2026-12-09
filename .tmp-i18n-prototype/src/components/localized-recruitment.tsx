"use client";

import Link from "next/link";
import { useState } from "react";
import { recruitmentQuestions, scoreRecruitmentAnswers } from "@/lib/recruitment";
import { trackLead } from "@/lib/track";
import { recruitmentContent } from "@/lib/recruitment-reasons-preview";
import { commissionTerms } from "@/lib/recruitment-commission-preview";
import { IncomeSimulator as EnglishSimulator } from "@/components/recruitment/income-simulator-preview-en";
import { IncomeSimulator as FrenchSimulator } from "@/components/recruitment/income-simulator-preview-fr";
import { founderMessage } from "@/lib/recruitment-founder-preview";
import { recruitmentOpening } from "@/lib/recruitment-opening-preview";
import { recruitmentIntroduction } from "@/lib/recruitment-introduction-preview";
import { MobileCtaBar } from "@/components/recruitment/mobile-cta-bar";
import { ScrollProgress } from "@/components/recruitment/scroll-progress";
import { Trainers } from "@/components/recruitment/trainers";
import { recruitmentTraining } from "@/lib/recruitment-training-preview";

type Locale = "en" | "fr";
type Question = { text:string; options:{ label:string; points:number }[] };
type CommissionCopy = { readonly headers:readonly string[]; readonly tiers:readonly (readonly string[])[]; readonly note:string };
function CommissionTable({ copy }: { copy:CommissionCopy }) {
  return <><div className="mt-5 overflow-x-auto"><table className="w-full min-w-[560px] border-collapse text-left"><thead><tr>{copy.headers.map((heading) => <th key={heading} scope="col">{heading}</th>)}</tr></thead><tbody>{copy.tiers.map((row) => <tr key={row[0]} className="border-t border-[var(--border)]">{row.map((value, index) => <td key={index} className="px-2 py-3">{value}</td>)}</tr>)}</tbody></table></div><p className="mt-5 text-sm">{copy.note}</p></>;
}
type ContentRow = { readonly title:string; readonly text:string };
function ContentSection({ title, rows, numbered = false }: { title:string; rows:readonly ContentRow[]; numbered?:boolean }) {
  return <section className="mt-12"><h2 className="text-2xl font-bold">{title}</h2><div className="mt-5 grid gap-4">{rows.map((row, index) => <article key={index} className="rounded-md border border-[var(--border)] bg-white p-6"><h3 className="font-bold">{numbered && `${String(index + 1).padStart(2, "0")} `}{row.title}</h3>{row.text && <p className="mt-2">{row.text}</p>}</article>)}</div></section>;
}
function saveQuizResult(answers:number[], score:{ score:number; level:string }) {
  try { localStorage.setItem("quiz_perfil", JSON.stringify({ answers, score:score.score, level:score.level, ts:Date.now() })); } catch {}
}
const times = ["Manhã (9h-13h)", "Tarde (14h-18h)", "Fim de dia (após 18h)", "Qualquer horário"];
const copy = {
  en:{ title:"Careers at Figueira Home", intro:"Explore the opportunity to build a career in property.", draft:"This translation is a draft and requires review.", fallback:"The questionnaire is currently available in Portuguese.", quiz:"Profile questionnaire", question:"Question", of:"of", previous:"Previous", result:"Your result", points:"points", restart:"Retake questionnaire", report:"Receive your profile report by email", reportNotice:"The personalised report and email are in Portuguese.", name:"Name", email:"Email", phone:"Phone", location:"Location", situation:"Current professional situation", motivation:"Why are you considering a career change?", time:"Best time to talk", timeOptions:["Morning (9am–1pm)","Afternoon (2pm–6pm)","Evening (after 6pm)","Any time"], whatsapp:"I consent to WhatsApp contact to arrange the initial conversation.", privacy:"I consent to my data being processed for recruitment in accordance with the", reportPrivacy:"I consent to my data being processed to receive the report and related communications in accordance with the", privacyLink:"Privacy Policy", sendReport:"Send my report", apply:"Submit your interest", send:"Send application", sending:"Sending…", sent:"Your application has been received.", reportSent:"Your report has been sent. Please check your email.", error:"Unable to send. Please try again.", emailNotice:"The personalised report is in Portuguese." },
  fr:{ title:"Recrutement Figueira Home", intro:"Découvre une opportunité de carrière dans l’immobilier.", draft:"Cette traduction est provisoire et doit être vérifiée.", fallback:"Le questionnaire est actuellement disponible en portugais.", quiz:"Questionnaire de profil", question:"Question", of:"sur", previous:"Précédent", result:"Ton résultat", points:"points", restart:"Recommencer le questionnaire", report:"Recevoir ton rapport de profil par email", reportNotice:"Le rapport personnalisé et l’email sont en portugais.", name:"Nom", email:"Email", phone:"Téléphone", location:"Localité", situation:"Situation professionnelle actuelle", motivation:"Pourquoi envisages-tu de changer de carrière ?", time:"Meilleur moment pour te contacter", timeOptions:["Matin (9h–13h)","Après-midi (14h–18h)","Fin de journée (après 18h)","À tout moment"], whatsapp:"J’autorise le contact par WhatsApp pour organiser le premier entretien.", privacy:"J’autorise le traitement de mes données pour le recrutement conformément à la", reportPrivacy:"J’autorise le traitement de mes données pour recevoir le rapport et les communications associées conformément à la", privacyLink:"politique de confidentialité", sendReport:"Recevoir mon rapport", apply:"Faire part de ton intérêt", send:"Envoyer ma candidature", sending:"Envoi en cours…", sent:"Ta candidature a été reçue.", reportSent:"Ton rapport a été envoyé. Vérifie ton email.", error:"L’envoi a échoué. Réessaie.", emailNotice:"Le rapport personnalisé est en portugais." },
} as const;

export function LocalizedRecruitment({ locale, questions, translated }: { locale:Locale; questions:Question[]; translated:boolean }) {
  const t = copy[locale];
  const quizInvitation = locale === "en" ? "Find out if I’m suited to the role" : "Découvrir si j’ai le profil";
  const opening = recruitmentOpening[locale];
  const introduction = recruitmentIntroduction[locale];
  const training = recruitmentTraining[locale];
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>(Array(recruitmentQuestions.length).fill(-1));
  const [finished, setFinished] = useState(false);
  const [application, setApplication] = useState<"idle"|"sending"|"success"|"error">("idle");
  const [report, setReport] = useState<"idle"|"sending"|"success"|"error">("idle");
  const complete = answers.every((answer) => answer >= 0);
  const score = complete ? scoreRecruitmentAnswers(answers) : null;
  function choose(index:number) {
    const next = [...answers]; next[current] = index; setAnswers(next);
    if (current < recruitmentQuestions.length - 1) setCurrent(current + 1);
    else { const result = scoreRecruitmentAnswers(next); saveQuizResult(next, result); setFinished(true); }
  }
  async function sendReport(event:React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (!score) return;
    const data = new FormData(event.currentTarget);
    const breakdown = answers.map((answer, index) => ({ pergunta:recruitmentQuestions[index].text, dimensao:recruitmentQuestions[index].measures, resposta:recruitmentQuestions[index].options[answer].label, pontos:recruitmentQuestions[index].options[answer].points }));
    setReport("sending");
    try { const response = await fetch("/api/quiz-report", { method:"POST", headers:{ "Content-Type":"application/json" }, body:JSON.stringify({ name:String(data.get("report_name") || "").trim() || "Visitante", email:String(data.get("report_email") || "").trim(), score:score.score, level:score.level, breakdown, privacy_consent:data.get("report_privacy_consent") === "on" }) }); setReport(response.ok ? "success" : "error"); } catch { setReport("error"); }
  }
  async function sendApplication(event:React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); const data = new FormData(event.currentTarget); setApplication("sending");
    let savedAnswers:number[] | null = null; try { const saved = localStorage.getItem("quiz_perfil"); if (saved) savedAnswers = JSON.parse(saved).answers ?? null; } catch {}
    try { const response = await fetch("/api/recrutamento", { method:"POST", headers:{ "Content-Type":"application/json" }, body:JSON.stringify({ name:String(data.get("name") || ""), email:String(data.get("email") || ""), phone:String(data.get("phone") || ""), location:String(data.get("location") || ""), professional_situation:String(data.get("professional_situation") || ""), motivation:String(data.get("motivation") || ""), contact_preference:String(data.get("contact_preference") || times[3]), whatsapp_consent:data.get("whatsapp_consent") === "on", privacy_consent:data.get("privacy_consent") === "on", website:String(data.get("website") || ""), answers:savedAnswers }) }); if (response.ok) { setApplication("success"); trackLead(); } else setApplication("error"); } catch { setApplication("error"); }
  }
  return <main className="recruitment-page bg-[var(--r-bg)] pt-28"><div className="container mx-auto max-w-3xl px-6 pb-20"><h1 className="section-title">{opening.title}</h1><p className="mt-4">{opening.intro}</p><div className="mt-5 flex flex-wrap gap-4"><a className="btn btn-primary" href="#quiz">{locale === "en" ? "Explore your profile" : "Découvrir ton profil"}</a><a className="underline" href="#formulario">{locale === "en" ? "Talk to us" : "Parler avec nous"}</a></div><p className="mt-3 text-sm">{opening.timing}</p><p role="status" className="mt-4 rounded-md border p-4">{t.draft} {locale === "en" ? "This preview is incomplete; some information is not yet shown." : "Cet aperçu est incomplet ; certaines informations ne sont pas encore affichées."}</p>
    <section className="mt-12"><h2 className="text-2xl font-bold">{introduction[0]}</h2><p className="mt-4 leading-7">{introduction[1]}</p><p className="mt-4 leading-7">{introduction[2]}</p></section>
    <ContentSection title={locale === "en" ? "Is this opportunity for you?" : "Cette opportunité est-elle faite pour toi ?"} rows={recruitmentContent[locale].fitReasons} />
    <section className="mt-12"><h2 className="whitespace-pre-line text-2xl font-bold">{introduction[3]}</h2><p className="mt-4 leading-7">{introduction[4]}</p><p className="mt-4 leading-7">{introduction[5]}</p><h3 className="mt-6 text-xl font-bold">{introduction[6]}</h3><p className="mt-4 leading-7">{introduction[7]}</p></section>
    <ContentSection title={locale === "en" ? "Support and development" : "Accompagnement et développement"} rows={recruitmentContent[locale].differentiators} />
    <section id="quiz" className="mt-12"><h2 className="text-2xl font-bold">{t.quiz}</h2>{!translated && <p role="status" className="mt-4">{t.fallback}</p>}
      {!finished ? <div className="mt-5 rounded-md bg-white p-6"><p>{t.question} {current + 1} {t.of} {questions.length}</p><h3 lang={translated ? undefined : "pt-PT"} className="mt-4 text-xl font-bold">{questions[current].text}</h3><div className="mt-5 grid gap-3">{questions[current].options.map((option,index) => <button lang={translated ? undefined : "pt-PT"} key={index} type="button" onClick={() => choose(index)} className="rounded-md border border-[var(--border)] p-4 text-left">{option.label}</button>)}</div>{current > 0 && <button type="button" onClick={() => setCurrent(current - 1)} className="mt-5 underline">{t.previous}</button>}</div> : <div className="mt-5 rounded-md bg-white p-6"><h3 className="text-xl font-bold">{t.result}: {score?.score}/30 {t.points}</h3><button type="button" className="mt-4 underline" onClick={() => { setAnswers(Array(recruitmentQuestions.length).fill(-1)); setCurrent(0); setFinished(false); setReport("idle"); }}>{t.restart}</button><p className="mt-5">{t.reportNotice}</p>{report === "success" ? <p role="status">{t.reportSent}</p> : <form onSubmit={sendReport} className="mt-4 grid gap-3"><h4 className="font-bold">{t.report}</h4><label>{t.name}<input className="block w-full rounded-md border p-2" name="report_name" /></label><label>{t.email}<input className="block w-full rounded-md border p-2" type="email" name="report_email" required /></label><label><input type="checkbox" name="report_privacy_consent" required /> {t.reportPrivacy} <Link className="underline" target="_blank" href={`/${locale}/politica-privacidade`}>{t.privacyLink}</Link>.</label>{report === "error" && <p role="alert">{t.error}</p>}<button className="btn btn-primary" disabled={report === "sending"}>{report === "sending" ? t.sending : t.sendReport}</button></form>}</div>}
    </section>
    <section className="mt-12"><h2 className="text-2xl font-bold">{introduction[8]}</h2><p className="mt-4 leading-7">{introduction[9]}</p></section>
    <section className="mt-12"><h2 className="text-2xl font-bold">{training["segment.21"]}</h2><p className="mt-4 leading-7">{training["segment.22"]}</p><p className="mt-4 leading-7">{training["segment.23"]}</p><p className="mt-4 leading-7">{training["segment.24"]}</p><p className="mt-4 leading-7">{training["segment.25"]}</p></section>
    <ContentSection title={locale === "en" ? "Training modules" : "Modules de formation"} rows={recruitmentContent[locale].trainingModules} />
    <section className="mt-12"><p className="whitespace-pre-line leading-7">{training["segment.32"]}</p><h2 className="mt-5 text-2xl font-bold">{training["segment.33"]}</h2><p className="mt-4 leading-7">{training["segment.34"]}</p><p className="mt-4 whitespace-pre-line leading-7">{training["segment.35"]}</p></section>
    <ContentSection title={locale === "en" ? "Academy topics" : "Thèmes de l’académie"} rows={recruitmentContent[locale].academyTopics} />
    <section className="mt-12"><p className="whitespace-pre-line leading-7">{training["segment.37"]}</p><p className="mt-4 leading-7">{training["segment.38"]}</p></section>
    <Trainers locale={locale} />
    <ContentSection title={locale === "en" ? "What you will find with us" : "Ce que tu trouveras chez nous"} rows={recruitmentContent[locale].benefits} />
    <ContentSection title={locale === "en" ? "How we work" : "Notre façon de travailler"} rows={recruitmentContent[locale].howWeWork} />
    <section className="mt-12"><p className="text-sm font-bold">{locale === "en" ? "Real case" : "Cas réel"} · {opening.year}</p><h2 className="mt-3 text-2xl font-bold">{opening.caseHeading}</h2><p className="mt-4 leading-7">{opening.caseText}</p><dl className="mt-5 grid gap-4 sm:grid-cols-2"><div className="rounded-md border p-5"><dt>{opening.dealsLabel}</dt><dd className="mt-2 text-2xl font-bold">{opening.deals}</dd></div><div className="rounded-md border p-5"><dt>{opening.turnoverLabel}</dt><dd className="mt-2 text-2xl font-bold">{opening.turnover}</dd></div></dl></section>
    <div className="mt-12"><p>{locale === "en" ? "The simulator translation is a draft and requires review." : "La traduction du simulateur est provisoire et doit être vérifiée."}</p><div lang="pt-PT">{locale === "en" ? <EnglishSimulator /> : <FrenchSimulator />}</div></div>
    <section className="mt-12"><h2 className="text-2xl font-bold">{locale === "en" ? "Commission plan" : "Plan de commissions"}</h2><p className="mt-4">{locale === "en" ? "Draft translation. Please review the Portuguese original below." : "Traduction provisoire. Consulte le texte original portugais ci-dessous."}</p><CommissionTable copy={commissionTerms.translations[locale]} /><details className="mt-5"><summary>{locale === "en" ? "Show Portuguese original" : "Afficher le texte original portugais"}</summary><div lang="pt-PT"><CommissionTable copy={commissionTerms} /></div></details></section>
    <section className="mt-12"><p className="text-sm font-bold">{locale === "en" ? "A message from the founder" : "Un message du fondateur"}</p><p className="mt-4 font-bold" translate="no">Miguel Germano</p>{founderMessage[locale].map((item, index) => item.kind === "heading" ? <h2 className="mt-5 text-2xl font-bold" key={index}>{item.text}</h2> : item.kind === "subheading" ? <h3 className="mt-6 text-xl font-bold" key={index}>{item.text}</h3> : <p className="mt-4 leading-7" key={index}>{item.text}</p>)}</section>
    <ContentSection title={locale === "en" ? "How the process works" : "Comment se déroule le processus"} rows={recruitmentContent[locale].processSteps} numbered />
    <p className="mt-4 leading-7">{training["segment.70"]}</p>
    <ContentSection title={locale === "en" ? "You may be wondering..." : "Tu te poses peut-être ces questions..."} rows={recruitmentContent[locale].commonDoubts} />
    <section id="formulario" className="mt-12"><h2 className="text-2xl font-bold">{t.apply}</h2>{application === "success" ? <p role="status" className="mt-5">{t.sent}</p> : <form onSubmit={sendApplication} className="mt-5 grid gap-4 rounded-md bg-white p-6"><input className="hidden" name="website" tabIndex={-1} autoComplete="off" />{([["name",t.name,"text"],["phone",t.phone,"tel"],["email",t.email,"email"],["location",t.location,"text"]] as const).map(([name,label,type]) => <label key={name}>{label}<input className="block w-full rounded-md border p-2" name={name} type={type} required minLength={name === "name" ? 2 : name === "phone" ? 6 : undefined} /></label>)}<label>{t.situation}<input className="block w-full rounded-md border p-2" name="professional_situation" /></label><label>{t.motivation}<textarea className="block w-full rounded-md border p-2" name="motivation" required minLength={12} /></label><label>{t.time}<select className="block w-full rounded-md border p-2" name="contact_preference" defaultValue={times[3]}>{times.map((value,index) => <option key={value} value={value}>{t.timeOptions[index]}</option>)}</select></label><label><input name="whatsapp_consent" type="checkbox" /> {t.whatsapp}</label><label><input name="privacy_consent" type="checkbox" required /> {t.privacy} <Link className="underline" target="_blank" href={`/${locale}/politica-privacidade`}>{t.privacyLink}</Link>.</label>{application === "error" && <p role="alert">{t.error}</p>}<button disabled={application === "sending"} className="btn btn-primary">{application === "sending" ? t.sending : t.send}</button></form>}</section>
    <ContentSection title={locale === "en" ? "Frequently asked questions" : "Questions fréquentes"} rows={recruitmentContent[locale].faqs} />
    <section className="mt-12 rounded-md bg-[var(--r-secondary)] p-6 text-center sm:p-10">
      <h2 className="mx-auto max-w-xl text-xl font-bold">
        {locale === "en"
          ? "Training makes a difference when someone helps you put what you learn into practice."
          : "La formation fait la différence quand quelqu’un t’aide à mettre en pratique ce que tu apprends."}
      </h2>
      <dl className="mx-auto mt-6 grid max-w-md grid-cols-2 gap-4">
        <div>
          <dt className="font-bold">{locale === "en" ? "Training" : "Formation"}</dt>
          <dd className="mt-1 text-sm">{locale === "en" ? "Builds knowledge" : "Apporte les connaissances"}</dd>
        </div>
        <div>
          <dt className="font-bold">{locale === "en" ? "Support" : "Accompagnement"}</dt>
          <dd className="mt-1 text-sm">{locale === "en" ? "Turns knowledge into results" : "Transforme les connaissances en résultats"}</dd>
        </div>
      </dl>
    </section>
    <section className="mt-12 rounded-md border border-[var(--border)] bg-white p-6 text-center sm:p-10">
      <h2 className="mx-auto max-w-xl text-2xl font-bold">
        {locale === "en"
          ? "Maybe you don’t need another job. Maybe you need a new direction."
          : "Tu as peut-être besoin de changer de cap, plutôt que de changer d’emploi."}
      </h2>
      <p className="mx-auto mt-4 max-w-xl leading-7">
        {locale === "en"
          ? "If you’re ambitious, keen to learn and ready for a new chapter in your career, start with a conversation."
          : "Si tu as de l’ambition, l’envie d’apprendre et le sentiment qu’il est temps d’ouvrir un nouveau chapitre professionnel, commençons par en parler."}
      </p>
      <a href="#quiz" className="btn btn-primary mt-6">
        {quizInvitation}
      </a>
      <p className="mt-4 text-sm">
        {locale === "en"
          ? "Places are limited so we can support each person closely."
          : "Les places sont limitées pour garantir un accompagnement de proximité."}
      </p>
    </section>
  </div>
    <ScrollProgress />
    <MobileCtaBar label={quizInvitation} showImmediately />
  </main>;
}
