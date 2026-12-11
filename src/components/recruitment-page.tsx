import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Image from "next/image";
import { ArrowRight, BadgeCheck, BookOpen, Briefcase, BrainCircuit, Camera, CheckCircle2, ChevronDown, Compass, Flame, GraduationCap, Handshake, Home as HomeIcon, Layers, Megaphone, Phone, PhoneCall, Plus, PlayCircle, Rocket, Search, Sparkles, Star, Target, TrendingUp, Users, UsersRound, Wrench, Zap } from "lucide-react";
import { RecruitmentLeadForm, RecruitmentQuiz } from "@/components/recruitment-form";
import { IncomeSimulator } from "@/components/recruitment/income-simulator";
import { PotentialChart } from "@/components/recruitment/potential-chart";
import { Trainers } from "@/components/recruitment/trainers";
import { ScrollProgress } from "@/components/recruitment/scroll-progress";
import { MobileCtaBar } from "@/components/recruitment/mobile-cta-bar";
import { VideoFooter } from "@/components/video-footer";
import { loadRecruitment } from "@/i18n/load";
import { localizedPath, type Locale } from "@/lib/i18n";

// /recrutamento nos 3 idiomas (app/(pt)/recrutamento, app/en/recrutamento, app/fr/recrutamento).
const recruitBody = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-recruit-body", display: "swap" });
const recruitDisplay = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-recruit-display", display: "swap" });

export async function recruitmentMetadata(locale: Locale): Promise<Metadata> {
  const t = await loadRecruitment(locale);
  return { title: t.metaTitle, description: t.metaDescription, alternates: { canonical: localizedPath("/recrutamento", locale) } };
}

// Ícones pela ordem dos itens do dicionário.
const fitIcons = [Briefcase, Compass, TrendingUp, Sparkles, Flame];
const differentiatorIcons = [UsersRound, BadgeCheck, GraduationCap, Sparkles, Rocket];
const moduleIcons = [BookOpen, Wrench, Megaphone, Search, PhoneCall, HomeIcon, Handshake, Camera, Users, TrendingUp, Star];
const academyIcons = [GraduationCap, Handshake, TrendingUp, Sparkles];
const academyCard = [[BadgeCheck, 92], [Handshake, 62], [TrendingUp, 38], [BrainCircuit, 14]] as const;
const partnerIcons = [PlayCircle, HomeIcon, GraduationCap, Sparkles, CheckCircle2];
const howWeWorkIcons = [Target, GraduationCap, BrainCircuit, Handshake, Sparkles, Zap];

export async function RecruitmentPage({ locale }: { locale: Locale }) {
  const t = await loadRecruitment(locale);
  const jobPosting = { "@context": "https://schema.org", "@type": "JobPosting", title: "Consultor(a) Imobiliário(a)", description: "Oportunidade de carreira no imobiliário com acompanhamento, formação e tecnologia.", datePosted: "2026-07-14", employmentType: "FULL_TIME", hiringOrganization: { "@type": "Organization", name: "Figueira Home" }, jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: "Figueira da Foz", addressCountry: "PT" } } };

  return (
    <>
      <main className={`recruitment-page ${recruitBody.variable} ${recruitDisplay.variable}`}>
        <ScrollProgress />
        <MobileCtaBar label={t.hero.quizCta} />
        {/* Hero */}
        <section className="relative isolate overflow-hidden pt-[72px] text-white" style={{ background: "var(--r-gradient-hero)" }}>
          <div className="container relative z-10 mx-auto grid gap-12 px-6 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-24">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--r-accent)]/30 bg-[var(--r-accent)]/10 px-4 py-1.5 text-xs font-bold text-[var(--r-accent)]"><Sparkles size={14} />{` ${t.hero.badge}`}</span>
              <h1 className="mt-6 text-[clamp(2.4rem,5.5vw,4.2rem)] font-extrabold leading-[1.02]">{t.hero.title[0]}<span className="text-[var(--r-accent)]">{t.hero.title[1]}</span>{t.hero.title[2]}</h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-white/80">{t.hero.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#quiz" className="inline-flex items-center gap-2 rounded-full bg-[var(--r-gradient-gold)] px-6 py-3.5 text-sm font-bold text-[var(--r-accent-fg)] shadow-[var(--r-shadow-gold)] transition hover:opacity-90" style={{ background: "var(--r-gradient-gold)" }}>{`${t.hero.quizCta} `}<ArrowRight size={16} /></a>
                <a href="#formulario" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"><Phone size={16} />{` ${t.hero.talkCta}`}</a>
              </div>
              <p className="mt-3 text-xs font-semibold text-white/60">{t.hero.timing}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/15 pt-6 text-sm">
                <span className="inline-flex items-center gap-2 font-semibold text-white/70"><span className="h-1.5 w-1.5 rounded-full bg-[var(--r-accent)]" />{` ${t.hero.limited}`}</span>
                <span><strong className="text-[var(--r-accent)]">+218</strong>{` ${t.hero.deals}`}</span>
                <span><strong className="text-[var(--r-accent)]">+1,8M€</strong>{` ${t.hero.commissions}`}</span>
              </div>
            </div>
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-[var(--r-shadow-elegant)]">
                <Image src="/hero-team-recrutamento.webp" alt={t.hero.imageAlt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" priority />
              </div>
              <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-[var(--r-primary)]/90 px-5 py-3 text-sm font-bold backdrop-blur-sm">{t.hero.caption}</div>
            </div>
          </div>
          <svg className="absolute bottom-[-1px] left-0 z-10 h-14 w-full" viewBox="0 0 1440 64" preserveAspectRatio="none" aria-hidden="true"><path d="M0,64 C360,0 1080,0 1440,64 L1440,64 L0,64 Z" fill="var(--r-bg)" /></svg>
        </section>

        {/* Fit section */}
        <section className="bg-[var(--r-bg)] py-20 lg:py-28">
          <div className="container mx-auto px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-extrabold text-[var(--r-primary)] sm:text-4xl">{t.fit.title}</h2>
              <p className="mt-4 text-[var(--r-muted-fg)]">{t.fit.intro}</p>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {t.fit.items.map(([title, body], i) => {
                const Icon = fitIcons[i];
                return (
                  <div key={title} className="rounded-2xl border border-[var(--r-border)] bg-[var(--r-card)] p-7 shadow-[var(--r-shadow-card)]">
                    <span className="grid h-12 w-12 place-items-center rounded-xl" style={{ background: "var(--r-gradient-gold)" }}><Icon size={22} className="text-[var(--r-accent-fg)]" /></span>
                    <p className="mt-5 font-extrabold leading-snug text-[var(--r-primary)]">{title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--r-muted-fg)]">{body}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-20 text-center text-white lg:py-28" style={{ background: "var(--r-gradient-dark)" }}>
          <div className="container mx-auto max-w-3xl px-6">
            <p className="text-lg font-bold text-white/90">{t.direction.lead}</p>
            <h2 className="mt-4 text-[clamp(1.9rem,4.5vw,3rem)] font-extrabold leading-[1.08]">{t.direction.title[0]}<br /><span className="text-[var(--r-accent)]">{t.direction.title[1]}</span></h2>
            <p className="mx-auto mt-6 max-w-2xl text-white/70">{t.direction.body}</p>
            <p className="mx-auto mt-4 max-w-2xl font-bold text-[var(--r-accent)]">{t.direction.highlight}</p>
            <a href="#quiz" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--r-gradient-gold)] px-7 py-3.5 text-sm font-bold text-[var(--r-accent-fg)] shadow-[var(--r-shadow-gold)] transition hover:opacity-90" style={{ background: "var(--r-gradient-gold)" }}>{`${t.direction.cta} `}<ArrowRight size={16} /></a>
          </div>
        </section>

        {/* Differentiation */}
        <section className="bg-[var(--r-bg)] py-20 lg:py-28">
          <div className="container mx-auto px-6">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-wider text-[var(--r-accent-fg)]">{t.differentiation.eyebrow}</span>
              <h2 className="mt-3 text-3xl font-extrabold text-[var(--r-primary)] sm:text-4xl">{t.differentiation.title}</h2>
              <p className="mt-4 text-[var(--r-muted-fg)]">{t.differentiation.intro}</p>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {t.differentiation.items.map(([title, body], i) => {
                const Icon = differentiatorIcons[i];
                return (
                  <div key={title} className="rounded-2xl bg-[var(--r-card)] p-6 text-center shadow-[var(--r-shadow-card)]">
                    <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[var(--r-accent)]/15 text-[var(--r-accent-fg)]"><Icon size={22} /></span>
                    <p className="mt-4 font-extrabold text-[var(--r-primary)]">{title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--r-muted-fg)]">{body}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <RecruitmentQuiz t={t.quiz} locale={locale} />

        {/* Academy intro */}
        <section className="bg-[var(--r-bg)] py-20 lg:py-28">
          <div className="container mx-auto px-6">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <span className="text-sm font-bold uppercase tracking-wider text-[var(--r-accent-fg)]">{t.academy.eyebrow}</span>
                <h2 className="mt-3 text-3xl font-extrabold text-[var(--r-primary)] sm:text-4xl">{t.academy.title}</h2>
                <p className="mt-4 text-[var(--r-muted-fg)]">{t.academy.intro}</p>
                <ul className="mt-6 grid gap-3">
                  {t.academy.bullets.map((item, i) => {
                    const Icon = academyIcons[i];
                    return <li key={item} className="flex items-center gap-3 text-sm font-semibold text-[var(--r-fg)]"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[var(--r-accent)]/15 text-[var(--r-accent-fg)]"><Icon size={16} /></span> {item}</li>;
                  })}
                </ul>
              </div>
              <div className="overflow-hidden rounded-2xl bg-[var(--r-card)] shadow-[var(--r-shadow-elegant)]">
                <div className="flex items-center gap-3 px-6 py-5" style={{ background: "var(--r-primary)" }}>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 text-white"><GraduationCap size={18} /></span>
                  <div className="flex-1"><p className="text-sm font-extrabold text-white">{t.academy.cardTitle}</p><p className="text-xs text-white/60">{t.academy.cardSubtitle}</p></div>
                  <span className="rounded-full bg-[var(--r-accent)] px-3 py-1 text-xs font-bold text-[var(--r-accent-fg)]">{t.academy.cardStatus}</span>
                </div>
                <div className="grid grid-cols-3 divide-x divide-[var(--r-border)] border-b border-[var(--r-border)] py-5 text-center">
                  {["11", "100%", "1"].map((value, i) => <div key={value}><p className="text-xl font-extrabold text-[var(--r-primary)]">{value}</p><p className="mt-1 text-xs font-semibold text-[var(--r-muted-fg)]">{t.academy.cardStats[i]}</p></div>)}
                </div>
                <div className="divide-y divide-[var(--r-border)]">
                  {t.academy.cardModules.map(([title, sub], i) => {
                    const [Icon, pct] = academyCard[i];
                    return (
                      <div key={title} className="flex items-center gap-4 px-6 py-4">
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-[var(--r-accent)]/15 text-[var(--r-accent-fg)]"><Icon size={19} /></span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-extrabold text-[var(--r-primary)]">{title}</p>
                          <p className="text-xs text-[var(--r-muted-fg)]">{sub}</p>
                          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--r-border)]"><div className="h-full rounded-full" style={{ width: `${pct}%`, background: "var(--r-gradient-gold)" }} /></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="flex items-center justify-between px-6 py-4 text-xs font-semibold">
                  <span className="text-[var(--r-muted-fg)]">{t.academy.cardUpdated}</span>
                  <span className="inline-flex items-center gap-1.5 text-[var(--r-accent-fg)]"><Sparkles size={13} />{` ${t.academy.cardNew}`}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Training plan */}
        <section className="relative overflow-hidden py-20 lg:py-28" style={{ background: "var(--r-gradient-dark)", backgroundImage: "radial-gradient(hsl(46 30% 60% / .12) 1px, transparent 1px), var(--r-gradient-dark)", backgroundSize: "22px 22px, auto" }}>
          <div className="container relative mx-auto px-6">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--r-accent)]/30 px-4 py-1.5 text-xs font-bold text-[var(--r-accent)]"><BookOpen size={14} />{` ${t.plan.badge}`}</span>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-white sm:text-4xl">{t.plan.title[0]}<span className="text-[var(--r-accent)]">{t.plan.title[1]}</span></h2>
              <p className="mt-4 text-white/65">{t.plan.intro}</p>
            </div>
            <ol className="mx-auto mt-12 grid max-w-3xl gap-3">
              {t.plan.modules.map((title, index) => {
                const Icon = moduleIcons[index];
                return (
                  <li key={title} className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 text-[var(--r-accent)]"><Icon size={17} /></span>
                    <span className="text-xs font-extrabold text-[var(--r-accent)]">{String(index).padStart(2, "0")}</span>
                    <span className="flex-1 text-sm font-bold text-white">{title}</span>
                    <ChevronDown size={16} className="text-white/40" />
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* Academia Novo Imobiliário — complemento + comparação + tópicos (bloco escuro contínuo) */}
        <section className="relative overflow-hidden py-20 text-white lg:py-28" style={{ background: "var(--r-gradient-dark)" }}>
          <div className="pointer-events-none absolute -top-24 left-0 h-80 w-80 rounded-full bg-[var(--r-accent)]/10 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-[var(--r-accent)]/10 blur-[100px]" />
          <div className="container relative mx-auto px-6">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--r-accent)]/30 px-4 py-1.5 text-xs font-bold text-[var(--r-accent)]"><Layers size={14} />{` ${t.partner.badge}`}</span>
              <h2 className="mt-5 text-2xl font-extrabold leading-tight sm:text-3xl lg:text-4xl">{t.partner.title[0]}<span className="text-[var(--r-accent)]">{t.partner.title[1]}</span>{t.partner.title[2]}</h2>
              <p className="mt-5 text-white/65">{t.partner.intro}</p>
            </div>

            <ul className="mx-auto mt-10 grid max-w-2xl gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-8">
              {t.partner.bullets.map((item, i) => {
                const Icon = partnerIcons[i];
                return <li key={item} className="flex items-center gap-3.5 text-sm font-semibold"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full" style={{ background: "var(--r-gradient-gold)" }}><Icon size={16} className="text-[var(--r-accent-fg)]" /></span> {item}</li>;
              })}
            </ul>

            <div className="mt-16 text-center">
              <span className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[var(--r-accent-fg)] shadow-[var(--r-shadow-gold)]" style={{ background: "var(--r-gradient-gold)" }}><Layers size={14} />{` ${t.partner.included}`}</span>
              <p className="mx-auto mt-5 max-w-2xl text-xl font-bold leading-snug sm:text-2xl">{t.partner.formula[0]}<span className="text-[var(--r-accent)]">{t.partner.formula[1]}</span></p>
            </div>

            <div className="mx-auto mt-10 flex max-w-4xl flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <div className="flex-1 rounded-2xl border border-white/10 bg-white/[0.03] p-6"><p className="font-extrabold">{t.partner.steps[0][0]}</p><p className="mt-1 text-sm text-white/60">{t.partner.steps[0][1]}</p></div>
              <span className="mx-auto grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/20 text-white/60"><Plus size={15} /></span>
              <div className="flex-1 rounded-2xl border border-white/10 bg-white/[0.03] p-6"><p className="font-extrabold">{t.partner.steps[1][0]}</p><p className="mt-1 text-sm text-white/60">{t.partner.steps[1][1]}</p></div>
              <span className="mx-auto grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/20 text-white/60"><ArrowRight size={15} /></span>
              <div className="flex-1 rounded-2xl p-6 text-[var(--r-accent-fg)] shadow-[var(--r-shadow-gold)]" style={{ background: "var(--r-gradient-gold)" }}><p className="font-extrabold">{t.partner.steps[2][0]}</p><p className="mt-1 text-sm opacity-90">{t.partner.steps[2][1]}</p></div>
            </div>
            <p className="mx-auto mt-8 max-w-2xl border-l-4 border-[var(--r-accent)] pl-5 text-sm italic text-white/60">{t.partner.note[0]}<span className="font-bold not-italic text-[var(--r-accent)]">{t.partner.note[1]}</span></p>

            <div className="mt-20">
              <div className="mx-auto max-w-2xl text-center">
                <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[var(--r-accent)]"><GraduationCap size={16} />{` ${t.partner.topicsEyebrow}`}</span>
                <h3 className="mt-3 text-2xl font-extrabold sm:text-3xl">{t.partner.topicsTitle}</h3>
                <p className="mt-3 text-white/65">{t.partner.topicsIntro}</p>
              </div>
              <ol className="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {t.partner.topics.map((topic, index) => (
                  <li key={topic} className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4"><span className="text-xs font-extrabold text-[var(--r-accent)]">{String(index + 1).padStart(2, "0")}</span><span className="text-sm font-semibold">{topic}</span></li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <Trainers t={t.trainers} />

        {/* Method quote */}
        <section className="py-16 text-center text-white" style={{ background: "var(--r-gradient-dark)" }}>
          <div className="container mx-auto px-6">
            <span className="text-sm font-bold uppercase tracking-wider text-[var(--r-accent)]">{t.method.eyebrow}</span>
            <p className="mx-auto mt-4 max-w-2xl text-2xl font-extrabold leading-snug sm:text-3xl">{t.method.quote[0]}<br />{t.method.quote[1]}<span className="text-[var(--r-accent)]">{t.method.quote[2]}</span>{t.method.quote[3]}</p>
          </div>
        </section>

        {/* Benefits */}
        <section className="bg-[var(--r-secondary)] py-20 lg:py-28">
          <div className="container mx-auto px-6">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-wider text-[var(--r-accent-fg)]">{t.benefits.eyebrow}</span>
              <h2 className="mt-3 text-3xl font-extrabold text-[var(--r-primary)] sm:text-4xl">{t.benefits.title}</h2>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {t.benefits.items.map(([title, body]) => (
                <div key={title} className="rounded-2xl border border-[var(--r-border)] bg-[var(--r-card)] p-6 shadow-[var(--r-shadow-card)]">
                  <p className="font-extrabold text-[var(--r-primary)]">{title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--r-muted-fg)]">{body}</p>
                </div>
              ))}
            </div>
            <p className="mx-auto mt-14 max-w-2xl text-center text-lg font-bold text-[var(--r-primary)]">{t.benefits.closing[0]}<br /><span className="font-normal text-[var(--r-muted-fg)]">{t.benefits.closing[1]}</span></p>
          </div>
        </section>

        <PotentialChart t={t.chart} />

        {/* How we work */}
        <section className="py-20 text-white lg:py-28" style={{ background: "var(--r-gradient-dark)" }}>
          <div className="container mx-auto px-6">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-wider text-[var(--r-accent)]">{t.howWeWork.eyebrow}</span>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">{t.howWeWork.title}</h2>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {t.howWeWork.items.map(([title, body], i) => {
                const Icon = howWeWorkIcons[i];
                return (
                  <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                    <Icon size={24} className="text-[var(--r-accent)]" />
                    <p className="mt-4 font-extrabold">{title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-white/65">{body}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Case study */}
        <section className="bg-[var(--r-bg)] py-20 lg:py-28">
          <div className="container mx-auto px-6">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-wider text-[var(--r-accent-fg)]">{t.caseStudy.eyebrow}</span>
              <h2 className="mt-3 text-3xl font-extrabold text-[var(--r-primary)] sm:text-4xl">{t.caseStudy.title}</h2>
            </div>
            <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_2fr] lg:items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--r-accent)]/30 bg-[var(--r-accent)]/10 px-4 py-1.5 text-xs font-bold text-[var(--r-accent-fg)]">{t.caseStudy.badge}</span>
                <p className="mt-5 text-lg leading-relaxed text-[var(--r-muted-fg)]">{t.caseStudy.body}</p>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border-2 border-[var(--r-accent)]/30 bg-[var(--r-card)] p-8 text-center shadow-[var(--r-shadow-card)]"><p className="text-5xl font-extrabold text-[var(--r-primary)]">17</p><p className="mt-2 text-sm font-semibold text-[var(--r-muted-fg)]">{t.caseStudy.deals}</p></div>
                <div className="rounded-2xl p-8 text-center text-[var(--r-accent-fg)] shadow-[var(--r-shadow-gold)]" style={{ background: "var(--r-gradient-gold)" }}><p className="text-4xl font-extrabold">~100.000€</p><p className="mt-2 text-sm font-semibold opacity-90">{t.caseStudy.turnover}</p></div>
              </div>
            </div>
          </div>
        </section>

        <IncomeSimulator t={t.simulator} />

        {/* Commission table */}
        <section className="bg-[var(--r-bg)] py-20 lg:py-28">
          <div className="container mx-auto px-6">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-wider text-[var(--r-accent-fg)]">{t.commission.eyebrow}</span>
              <h2 className="mt-3 text-3xl font-extrabold text-[var(--r-primary)] sm:text-4xl">{t.commission.title}</h2>
              <p className="mt-4 text-[var(--r-muted-fg)]">{t.commission.intro}</p>
            </div>
            <div className="mx-auto mt-10 max-w-4xl overflow-x-auto rounded-2xl bg-[var(--r-card)] shadow-[var(--r-shadow-elegant)]">
              <table className="w-full min-w-[560px] border-collapse text-left">
                <thead><tr style={{ background: "var(--r-primary)" }} className="text-white">{t.commission.headers.map((heading) => <th key={heading} className="px-5 py-4 text-xs font-bold uppercase tracking-wider">{heading}</th>)}</tr></thead>
                <tbody>{t.commission.tiers.map((row) => <tr key={row[0]} className="border-t border-[var(--r-border)]"><td className="px-5 py-4 text-lg font-extrabold text-[var(--r-primary)]">{row[0]}</td><td className="px-5 py-4 font-semibold">{row[1]}</td><td className="px-5 py-4 font-semibold">{row[2]}</td><td className="px-5 py-4 font-semibold">{row[3]}</td></tr>)}</tbody>
              </table>
            </div>
            <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-relaxed text-[var(--r-muted-fg)]">{t.commission.note}</p>
          </div>
        </section>

        {/* Founder message */}
        <section className="bg-[var(--r-bg)] py-20 lg:py-28">
          <div className="container mx-auto max-w-3xl px-6">
            <div className="flex items-center gap-4">
              <div className="relative h-16 w-16 overflow-hidden rounded-full"><Image src="/founder-miguel-germano.webp" alt="Miguel Germano" fill sizes="64px" className="object-cover" /></div>
              <div><p className="font-extrabold text-[var(--r-primary)]">Miguel Germano</p><p className="text-sm text-[var(--r-muted-fg)]">{t.founder.role}</p></div>
            </div>
            <span className="mt-8 inline-block text-sm font-bold uppercase tracking-wider text-[var(--r-accent-fg)]">{t.founder.eyebrow}</span>
            <h2 className="mt-3 text-2xl font-extrabold text-[var(--r-primary)] sm:text-3xl">{t.founder.title}</h2>
            <div className="prose-ai mt-6 grid gap-4 text-[var(--r-muted-fg)]">
              {t.founder.body.map(([kind, text]) =>
                kind === "h" ? <p key={text} className="mt-2 font-extrabold text-[var(--r-primary)]">{text}</p>
                : kind === "q" ? <blockquote key={text} className="border-l-4 border-[var(--r-accent)] pl-5 text-lg font-bold italic text-[var(--r-primary)]">{text}</blockquote>
                : kind === "end" ? <p key={text} className="text-xl font-extrabold text-[var(--r-primary)]">{text}</p>
                : <p key={text}>{text}</p>
              )}
            </div>
            <div className="mt-8 text-center">
              <a href="#formulario" className="inline-flex items-center gap-2 rounded-full bg-[var(--r-gradient-gold)] px-7 py-3.5 text-sm font-bold text-[var(--r-accent-fg)] shadow-[var(--r-shadow-gold)] transition hover:opacity-90" style={{ background: "var(--r-gradient-gold)" }}>{`${t.founder.cta} `}<ArrowRight size={16} /></a>
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="processo" className="bg-[var(--r-bg)] py-20 lg:py-28">
          <div className="container mx-auto px-6">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-wider text-[var(--r-accent-fg)]">{t.process.eyebrow}</span>
              <h2 className="mt-3 text-3xl font-extrabold text-[var(--r-primary)] sm:text-4xl">{t.process.title}</h2>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {t.process.steps.map(([title, body], i) => {
                const n = String(i + 1).padStart(2, "0");
                return (
                  <div key={n} className="rounded-2xl bg-[var(--r-card)] p-6 shadow-[var(--r-shadow-card)]">
                    <span className="text-2xl font-extrabold text-[var(--r-accent-fg)]">{n}</span>
                    <p className="mt-3 font-extrabold text-[var(--r-primary)]">{title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--r-muted-fg)]">{body}</p>
                  </div>
                );
              })}
            </div>
            <p className="mx-auto mt-10 max-w-xl text-center text-sm font-semibold text-[var(--r-muted-fg)]">{t.process.note}</p>
          </div>
        </section>

        {/* Common doubts */}
        <section className="bg-[var(--r-secondary)] py-20 lg:py-28">
          <div className="container mx-auto max-w-2xl px-6 text-center">
            <span className="text-sm font-bold uppercase tracking-wider text-[var(--r-accent-fg)]">{t.doubts.eyebrow}</span>
            <h2 className="mt-3 text-2xl font-extrabold text-[var(--r-primary)] sm:text-3xl">{t.doubts.title}</h2>
          </div>
          <div className="container mx-auto mt-10 grid max-w-2xl gap-4 px-6">
            {t.doubts.items.map(([doubt, answer]) => (
              <div key={doubt} className="rounded-2xl border border-[var(--r-border)] bg-[var(--r-card)] p-6 shadow-[var(--r-shadow-card)]">
                <p className="font-extrabold italic text-[var(--r-primary)]">{doubt}</p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--r-muted-fg)]">{answer}</p>
              </div>
            ))}
          </div>
        </section>

        <RecruitmentLeadForm t={t.form} locale={locale} />

        {/* FAQ */}
        <section className="bg-[var(--r-bg)] py-20 lg:py-28">
          <div className="container mx-auto max-w-3xl px-6">
            <div className="text-center">
              <span className="text-sm font-bold uppercase tracking-wider text-[var(--r-accent-fg)]">{t.faq.eyebrow}</span>
              <h2 className="mt-3 text-3xl font-extrabold text-[var(--r-primary)] sm:text-4xl">{t.faq.title}</h2>
            </div>
            <div className="mt-10 divide-y divide-[var(--r-border)] rounded-2xl bg-[var(--r-card)] px-2 shadow-[var(--r-shadow-card)]">
              {t.faq.items.map(([question, answer]) => (
                <details key={question} className="group px-4 py-5">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 font-extrabold text-[var(--r-primary)]">{question}<span className="shrink-0 text-xl font-bold text-[var(--r-accent-fg)] transition group-open:rotate-45">+</span></summary>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--r-muted-fg)]">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Formação + Acompanhamento diagram */}
        <section className="bg-[var(--r-secondary)] py-16 text-center">
          <div className="container mx-auto px-6">
            <p className="mx-auto max-w-2xl text-xl font-bold leading-relaxed text-[var(--r-primary)] sm:text-2xl">{t.diagram.title[0]}<br />{t.diagram.title[1]}</p>
            <div className="mx-auto mt-8 flex max-w-md items-center justify-center gap-6 text-sm">
              <div><p className="text-lg font-extrabold text-[var(--r-accent-fg)]">{t.diagram.training[0]}</p><p className="mt-1 text-[var(--r-muted-fg)]">{t.diagram.training[1]}</p></div>
              <span className="text-2xl text-[var(--r-muted-fg)]">+</span>
              <div><p className="text-lg font-extrabold text-[var(--r-accent-fg)]">{t.diagram.support[0]}</p><p className="mt-1 text-[var(--r-muted-fg)]">{t.diagram.support[1]}</p></div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 text-center text-white lg:py-28" style={{ background: "var(--r-gradient-dark)" }}>
          <div className="container mx-auto max-w-2xl px-6">
            <h2 className="text-3xl font-extrabold sm:text-4xl">{t.final.title}</h2>
            <p className="mt-4 text-white/70">{t.final.body}</p>
            <a href="#quiz" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[var(--r-gradient-gold)] px-7 py-3.5 text-sm font-bold text-[var(--r-accent-fg)] shadow-[var(--r-shadow-gold)] transition hover:opacity-90" style={{ background: "var(--r-gradient-gold)" }}>{`${t.hero.quizCta} `}<ArrowRight size={16} /></a>
            <p className="mt-4 text-xs font-semibold text-white/50">{t.final.note}</p>
          </div>
        </section>
      </main>
      {/* JobPosting só na versão portuguesa (canónica e indexável). */}
      {locale === "pt" && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPosting) }} />}
      <VideoFooter variant="recruitment" />
    </>
  );
}
