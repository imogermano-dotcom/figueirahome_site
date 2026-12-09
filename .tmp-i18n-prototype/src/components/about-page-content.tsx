import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Handshake, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { figueiraTeam } from "@/lib/team";
import { VideoFooter } from "@/components/video-footer";

import { getAboutCopy } from "@/lib/about-copy";
import { getLocalizedTeam } from "@/lib/translation-team-server";
const principles = [
  [MapPin, "Conhecimento local", "Conhecemos a Figueira da Foz para l\u00e1 dos mapas: as zonas, os ritmos e o valor de cada localiza\u00e7\u00e3o."],
  [Sparkles, "Apresenta\u00e7\u00e3o que valoriza", "Fotografia, v\u00eddeo, drone e comunica\u00e7\u00e3o digital colocados ao servi\u00e7o de cada im\u00f3vel."],
  [Handshake, "Rela\u00e7\u00f5es transparentes", "Explicamos cada decis\u00e3o, acompanhamos cada etapa e mantemos o processo claro do in\u00edcio ao fim."],
  [ShieldCheck, "Rigor no processo", "Tratamos cada neg\u00f3cio com prepara\u00e7\u00e3o, acompanhamento documental e foco no resultado certo."],
] as const;

export async function AboutPageContent({ locale = "pt" }: { locale?: "pt" | "en" | "fr" }) {
  const tr = getAboutCopy(locale);
  const localizedTeam = locale === "pt" ? figueiraTeam.map((member) => ({ member, translated:false, reviewed:true })) : await getLocalizedTeam(figueiraTeam, locale, "v1");
  const prefix = locale === "pt" ? "" : `/${locale}`;
  return (
    <>
      <main className="about-page">
        {locale !== "pt" && <p role="status" className="container mt-24 rounded-md border border-[var(--border)] p-4">{locale === "en" ? "This page is a draft translation awaiting review." : "Cette page est une traduction provisoire en attente de révision."}</p>}
        <section className="about-hero relative isolate min-h-[590px] overflow-hidden bg-[var(--navy)] pt-[72px] text-white">
          <Image
            src="/about/figueira-home-office.webp"
            alt={tr("Espaço de trabalho da Figueira Home com vista para a costa")}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="about-hero-overlay absolute inset-0" />
          <div className="container relative z-10 flex min-h-[518px] items-end py-16 md:py-20">
            <div className="max-w-[640px]">
              <p className="mb-5 text-xs font-extrabold uppercase tracking-[0.22em] text-[var(--gold-l)]">{tr("Figueira da Foz desde 2009")}</p>
              <h1 className="display-font text-[clamp(2.6rem,5vw,4.5rem)] font-extrabold leading-[0.98]">{tr("Uma casa é mais do que um negócio.")}</h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-white/78">{tr("É uma decisão de vida. A Figueira Home junta experiência local, método e proximidade para tornar cada transação mais segura e mais simples.")}</p>
            </div>
          </div>
          <svg className="absolute bottom-[-1px] left-0 z-10 h-16 w-full" viewBox="0 0 1440 64" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0,64 C360,0 1080,0 1440,64 L1440,64 L0,64 Z" fill="#ffffff" />
          </svg>
        </section>

        <section className="container py-20 md:py-28">
          <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--blue)]">{tr("A nossa história")}</p>
              <h2 className="section-title mt-4">{tr("Imobiliária local, com visão atual.")}</h2>
            </div>
            <div className="max-w-2xl text-[1.05rem] leading-8 text-[var(--muted)]">
              <p>{tr("A Figueira Home nasceu em 2009 para fazer a diferença no mercado imobiliário da região. Somos uma equipa local, licenciada pelo IMPIC com AMI 7968, que trabalha a compra, venda, arrendamento e avaliação de imóveis com acompanhamento próximo.")}</p>
              <p className="mt-5">{tr("Aliamos relações de confiança a ferramentas atuais de apresentação e divulgação. O objetivo é simples: dar a cada cliente informação clara, exposição eficaz e apoio real em cada decisão.")}</p>
            </div>
          </div>

          <div className="mt-14 grid overflow-hidden rounded-md border border-[var(--border)] sm:grid-cols-3">
            {[
              ["2009", "Ano de funda\u00e7\u00e3o"],
              ["AMI 7968", "Licen\u00e7a de media\u00e7\u00e3o imobili\u00e1ria"],
              ["Figueira da Foz", "Conhecimento de mercado local"]
            ].map(([value, label]) => (
              <div key={value} className="border-b border-[var(--border)] bg-[var(--offwhite)] px-7 py-8 text-center last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0">
                <div className="display-font text-2xl font-extrabold text-[var(--navy)]">{value}</div>
                <div className="mt-2 text-sm font-bold text-[var(--muted)]">{tr(label)}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-[var(--offwhite)] py-20 md:py-24">
          <div className="container">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--blue)]">{tr("Como trabalhamos")}</p>
              <h2 className="section-title mt-4">{tr("Cada imóvel merece uma estratégia à medida.")}</h2>
            </div>
            <div className="mt-12 grid gap-px overflow-hidden rounded-md border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-4">
              {principles.map(([Icon, title, description]) => (
                <article key={title} className="bg-white p-7">
                  <span className="grid h-11 w-11 place-items-center rounded-sm bg-[var(--navy)] text-[var(--gold-l)]"><Icon size={21} strokeWidth={1.8} /></span>
                  <h3 className="mt-6 font-extrabold">{tr(title)}</h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{tr(description)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="equipa" className="container py-20 md:py-28">
          {locale !== "pt" && localizedTeam.some((item) => !item.translated) && <p role="status" className="mb-6">{locale === "en" ? "Some team profiles are currently available in Portuguese." : "Certains profils de l’équipe sont actuellement disponibles en portugais."}</p>}
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--blue)]">{tr("As pessoas")}</p>
              <h2 className="section-title mt-4">{tr("Uma equipa que conhece o seu próximo passo.")}</h2>
            </div>
            <Link href={`${prefix}/contacto`} className="inline-flex items-center gap-2 font-extrabold text-[var(--blue)] hover:text-[var(--navy)]">{tr("Falar connosco")}<ArrowUpRight size={18} /></Link>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-md border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-3">
            {localizedTeam.map(({ member, translated, reviewed }) => (
              <Link key={member.id} href={`${prefix}/consultores/${member.id}`} className="group bg-white transition hover:bg-[var(--offwhite)]">
                <div className="relative aspect-[4/3] overflow-hidden bg-[var(--offwhite)]">{member.id === "leticia-carvalho" ? <div className="absolute inset-7 flex justify-center"><div className="relative aspect-square h-full max-w-full overflow-hidden rounded-full transition duration-500 group-hover:scale-105"><Image src={member.photo_url} alt={`${locale === "en" ? "Portrait of" : locale === "fr" ? "Portrait de" : "Retrato de"} ${member.name}`} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 40vw, 80vw" className="object-cover object-[center_30%]" /></div></div> : <Image src={member.photo_url} alt={`${locale === "en" ? "Portrait of" : locale === "fr" ? "Portrait de" : "Retrato de"} ${member.name}`} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-contain p-7 transition duration-500 group-hover:scale-105" />}</div>
                <div className="p-7">
                  <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--blue)]" lang={translated ? (locale === "en" ? "en-GB" : "fr-FR") : "pt-PT"}>{member.role}</p>
                  <h3 className="mt-2 text-xl font-extrabold group-hover:text-[var(--blue)]">{member.name}</h3>
                  <p className="mt-4 text-sm leading-7 text-[var(--muted)]" lang={translated ? (locale === "en" ? "en-GB" : "fr-FR") : "pt-PT"}>{member.bio}</p>
                  {translated && !reviewed && <p lang={locale === "en" ? "en-GB" : "fr-FR"} className="mt-2 text-xs">{locale === "en" ? "Draft translation — review required." : "Traduction provisoire — vérification requise."}</p>}
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="bg-[var(--navy)] py-16 text-white">
          <div className="container grid items-center gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--gold-l)]">{tr("Vamos conversar")}</p>
              <h2 className="display-font mt-3 text-3xl font-extrabold">{tr("Procura uma equipa para o acompanhar?")}</h2>
            </div>
            <Link href={`${prefix}/contacto`} className="btn btn-gold">{tr("Entrar em contacto")}<ArrowUpRight size={17} /></Link>
          </div>
        </section>
      </main>
      <VideoFooter />
    </>
  );
}
