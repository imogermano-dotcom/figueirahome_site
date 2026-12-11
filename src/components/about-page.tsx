import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Handshake, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { figueiraTeam } from "@/lib/team";
import { VideoFooter } from "@/components/video-footer";
import { loadAbout, loadHome } from "@/i18n/load";
import { localizedPath, type Locale } from "@/lib/i18n";

// /quem-somos nos 3 idiomas (app/(pt)/quem-somos, app/en/quem-somos, app/fr/quem-somos).
export async function aboutMetadata(locale: Locale): Promise<Metadata> {
  const t = await loadAbout(locale);
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: { canonical: localizedPath("/quem-somos", locale) }
  };
}

const principleIcons = [MapPin, Sparkles, Handshake, ShieldCheck];
const facts = ["2009", "AMI 7968", "Figueira da Foz"];

export async function AboutPage({ locale }: { locale: Locale }) {
  const [t, { team }] = await Promise.all([loadAbout(locale), loadHome(locale)]);
  const href = (path: string) => localizedPath(path, locale);
  return (
    <>
      <main className="about-page">
        <section className="about-hero relative isolate min-h-[590px] overflow-hidden bg-[var(--navy)] pt-[72px] text-white">
          <Image
            src="/about/figueira-home-office.webp"
            alt={t.heroAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="about-hero-overlay absolute inset-0" />
          <div className="container relative z-10 flex min-h-[518px] items-end py-16 md:py-20">
            <div className="max-w-[640px]">
              <p className="mb-5 text-xs font-extrabold uppercase tracking-[0.22em] text-[var(--gold-l)]">{t.eyebrow}</p>
              <h1 className="display-font text-[clamp(2.6rem,5vw,4.5rem)] font-extrabold leading-[0.98]">{t.title}</h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-white/78">{t.intro}</p>
            </div>
          </div>
          <svg className="absolute bottom-[-1px] left-0 z-10 h-16 w-full" viewBox="0 0 1440 64" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0,64 C360,0 1080,0 1440,64 L1440,64 L0,64 Z" fill="#ffffff" />
          </svg>
        </section>

        <section className="container py-20 md:py-28">
          <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--blue)]">{t.story.eyebrow}</p>
              <h2 className="section-title mt-4">{t.story.title}</h2>
            </div>
            <div className="max-w-2xl text-[1.05rem] leading-8 text-[var(--muted)]">
              <p>{t.story.body[0]}</p>
              <p className="mt-5">{t.story.body[1]}</p>
            </div>
          </div>

          <div className="mt-14 grid overflow-hidden rounded-md border border-[var(--border)] sm:grid-cols-3">
            {facts.map((value, i) => (
              <div key={value} className="border-b border-[var(--border)] bg-[var(--offwhite)] px-7 py-8 text-center last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0">
                <div className="display-font text-2xl font-extrabold text-[var(--navy)]">{value}</div>
                <div className="mt-2 text-sm font-bold text-[var(--muted)]">{t.story.facts[i]}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-[var(--offwhite)] py-20 md:py-24">
          <div className="container">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--blue)]">{t.method.eyebrow}</p>
              <h2 className="section-title mt-4">{t.method.title}</h2>
            </div>
            <div className="mt-12 grid gap-px overflow-hidden rounded-md border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-4">
              {t.method.principles.map(([title, description], i) => {
                const Icon = principleIcons[i];
                return (
                <article key={title} className="bg-white p-7">
                  <span className="grid h-11 w-11 place-items-center rounded-sm bg-[var(--navy)] text-[var(--gold-l)]"><Icon size={21} strokeWidth={1.8} /></span>
                  <h3 className="mt-6 font-extrabold">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{description}</p>
                </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="equipa" className="container py-20 md:py-28">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--blue)]">{t.team.eyebrow}</p>
              <h2 className="section-title mt-4">{t.team.title}</h2>
            </div>
            <Link href={href("/contacto")} className="inline-flex items-center gap-2 font-extrabold text-[var(--blue)] hover:text-[var(--navy)]">{`${t.team.contact} `}<ArrowUpRight size={18} /></Link>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-md border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-3">
            {figueiraTeam.map((member) => (
              <Link key={member.id} href={href(`/consultores/${member.id}`)} className="group bg-white transition hover:bg-[var(--offwhite)]">
                <div className="relative aspect-[4/3] overflow-hidden bg-[var(--offwhite)]">{member.id === "leticia-carvalho" ? <div className="absolute inset-7 flex justify-center"><div className="relative aspect-square h-full max-w-full overflow-hidden rounded-full transition duration-500 group-hover:scale-105"><Image src={member.photo_url} alt={`${team.portrait} ${member.name}`} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 40vw, 80vw" className="object-cover object-[center_30%]" /></div></div> : <Image src={member.photo_url} alt={`${team.portrait} ${member.name}`} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-contain p-7 transition duration-500 group-hover:scale-105" />}</div>
                <div className="p-7">
                  <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--blue)]" translate="no">{(member.role && team.roles[member.role]) || member.role}</p>
                  <h3 className="mt-2 text-xl font-extrabold group-hover:text-[var(--blue)]">{member.name}</h3>
                  <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{t.team.bios[member.id] ?? member.bio}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="bg-[var(--navy)] py-16 text-white">
          <div className="container grid items-center gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--gold-l)]">{t.cta.eyebrow}</p>
              <h2 className="display-font mt-3 text-3xl font-extrabold">{t.cta.title}</h2>
            </div>
            <Link href={href("/contacto")} className="btn btn-gold">{`${t.cta.button} `}<ArrowUpRight size={17} /></Link>
          </div>
        </section>
      </main>
      <VideoFooter />
    </>
  );
}
