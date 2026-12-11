import type { Metadata } from "next";
import Link from "next/link";
import { BarChart3, Camera, ClipboardList, Home, KeyRound, Megaphone, MoveRight, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { getFeaturedProperties, getProperties } from "@/lib/properties";
import { figueiraTeam } from "@/lib/team";
import { PropertyCard } from "@/components/property-card";
import { QuickSearch } from "@/components/quick-search";
import { ScrollEffects } from "@/components/scroll-effects";
import { VideoFooter } from "@/components/video-footer";
import { HeroExperience } from "@/components/hero-experience";
import { PropertyTotal } from "@/components/property-total";
import { loadHome, loadProperty } from "@/i18n/load";
import { localizedPath, type Locale } from "@/lib/i18n";

// Página inicial nos 3 idiomas (app/(pt)/page.tsx, app/en/page.tsx, app/fr/page.tsx).
// Dados dos imóveis (títulos, tipo, estado, localização) continuam em português: vêm do eGO.
export function homeMetadata(locale: Locale): Metadata {
  return { alternates: { canonical: locale === "pt" ? "/" : `/${locale}` } };
}

const featureIcons = [Camera, BarChart3, Megaphone, ClipboardList];
const serviceCards = [
  [Home, "/imoveis", "/services/comprar-imovel.webp"],
  [ShieldCheck, "/contacto?pedido=avaliacao", "/services/vender-imovel.webp"],
  [KeyRound, "/imoveis?negocio=arrendar", "/services/arrendar-trespassar.webp"]
] as const;
const stats = [300, 15, 500];
const testimonialNames = ["Ana Carvalho", "Ricardo Silva", "Luísa Monteiro"];

export async function HomePage({ locale }: { locale: Locale }) {
  const [t, { statuses }, featured, allProperties] = await Promise.all([
    loadHome(locale),
    loadProperty(locale),
    getFeaturedProperties(3),
    getProperties()
  ]);
  const href = (path: string) => localizedPath(path, locale);

  return (
    <>
      <main className="home-page">
      <ScrollEffects />
      <HeroExperience t={t.hero} locale={locale} properties={allProperties.map((property) => ({
        id: property.id,
        slug: property.slug,
        title: property.title,
        location: property.location,
        videoUrl: property.video_url || null
      }))} />

      <section className="bg-[var(--navy)] py-20">
        <div className="container">
          <div className="mb-10 grid items-center gap-8 md:grid-cols-[auto_1fr]">
            <h2 className="section-title font-body-heading text-white">{t.featured.title[0]}<br />{t.featured.title[1]}</h2>
            <p className="max-w-3xl leading-8 text-white/62">{t.featured.intro}</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {featured.map((property) => <PropertyCard key={property.id} property={property} dark viewLabel={t.featured.card} locale={locale} statuses={statuses} />)}
          </div>
          <div className="mt-10 text-center">
            <Link href={href("/imoveis")} className="btn btn-outline-light">{`${t.featured.viewAll} (`}<PropertyTotal initialCount={allProperties.length} />)</Link>
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--border)] bg-[var(--offwhite)] py-10">
        <QuickSearch t={t.quickSearch} locale={locale} />
      </section>

      <section className="container py-20">
        <div className="grid items-center gap-14 md:grid-cols-2">
          <div className="fade-left">
            <h2 className="section-title">{t.about.title}</h2>
            <p className="mt-5 leading-8 text-[var(--muted)]">{t.about.body[0]}</p>
            <p className="mt-4 leading-8 text-[var(--muted)]">{t.about.body[1]}</p>
            <div className="mt-8 flex flex-wrap gap-8">
              {stats.map((n, i) => (
                <div key={t.about.stats[i]}>
                  <div className="display-font text-3xl font-extrabold text-[var(--blue)]"><span className="count-num" data-count={n}>{n}</span><span className="text-[var(--gold)]">+</span></div>
                  <div className="text-sm font-bold text-[var(--muted)]">{t.about.stats[i]}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="fade-right relative rounded-md p-2">
            <div className="absolute left-0 top-0 h-24 w-24 border-l-4 border-t-4 border-[var(--blue)]" />
            <div className="absolute bottom-0 right-0 h-24 w-24 border-b-4 border-r-4 border-[var(--gold)]" />
            <div className="relative h-80 overflow-hidden rounded-md">
              <Image
                src="/about/quem-somos.webp"
                alt={t.about.mapAlt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-[260px_1fr]">
          <div>
            <h2 className="section-title">{t.features.title}</h2>
            <p className="mt-4 leading-7 text-[var(--muted)]">{t.features.intro}</p>
          </div>
          <div className="fade grid gap-6 sm:grid-cols-2">
            {t.features.items.map(([title, desc], i) => {
              const Icon = featureIcons[i];
              return (
                <div key={title} className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded border border-[var(--border)] bg-[var(--offwhite)]"><Icon size={20} /></span>
                  <div><h3 className="font-extrabold">{title}</h3><p className="mt-1 text-sm leading-6 text-[var(--muted)]">{desc}</p></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[var(--navy)] pb-16">
        <div className="container grid gap-6 md:grid-cols-3">
          {t.services.map(([title, desc, cta], index) => {
            const [Icon, path, image] = serviceCards[index];
            return (
              <article key={title} className="fade zoom-card rounded-md border border-white/10 bg-[var(--navy2)] text-white transition hover:-translate-y-1 hover:shadow-2xl" style={{ transitionDelay: `${index * 0.1}s` }}>
                <div className="service-media h-44 overflow-hidden" style={{ backgroundImage: `linear-gradient(90deg, rgba(5, 20, 38, 0.52), rgba(5, 20, 38, 0.08)), url(${image})` }}>
                  <div className="zoom-layer grid h-full w-full place-items-center">
                    <Icon size={42} strokeWidth={1.6} />
                  </div>
                </div>
                <div className="p-6">
                  <div className="mb-4 flex items-start justify-between gap-4">
                    <h2 className="display-font text-xl font-extrabold">{title}</h2>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded bg-[rgba(21,101,192,0.25)]"><Icon size={20} /></span>
                  </div>
                  <p className="mb-5 text-sm leading-7 text-white/62">{desc}</p>
                  <Link href={href(path)} className="inline-flex items-center gap-2 rounded-sm border border-white/25 px-4 py-2 text-sm font-bold">{cta} <MoveRight size={15} /></Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-[var(--offwhite)] py-16">
        <div className="container">
          <h2 className="section-title mb-8">{t.team.title}</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {figueiraTeam.map((member) => (
              <Link key={member.id} href={href(`/consultores/${member.id}`)} className="fade group rounded-md border border-[var(--border)] bg-white p-6 text-center transition hover:-translate-y-1 hover:border-[var(--gold)]">
                <div className="relative mx-auto mb-4 h-20 w-20 overflow-hidden rounded-full border-[3px] border-[var(--blue)] bg-[var(--offwhite)]"><Image src={member.photo_url} alt={`${t.team.portrait} ${member.name}`} fill sizes="80px" className={member.id === "leticia-carvalho" ? "rounded-full object-cover object-[center_30%] p-1" : "object-contain p-1"} /></div>
                <h3 className="font-extrabold group-hover:text-[var(--blue)]">{member.name}</h3>
                <p className="mt-1 text-xs font-extrabold uppercase tracking-wide text-[var(--blue)]" translate="no">{(member.role && t.team.roles[member.role]) || member.role}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-16">
        <h2 className="section-title mb-8 text-center">{t.testimonials.title}</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {t.testimonials.items.map(([date, text], i) => (
            <article key={testimonialNames[i]} className="fade rounded-md border border-[var(--border)] p-6">
              <div className="mb-4 text-[var(--gold)]" aria-label={t.testimonials.stars}>★★★★★</div>
              <p className="leading-7 text-[var(--muted)]">&quot;{text}&quot;</p>
              <div className="mt-5 font-extrabold">{testimonialNames[i]}</div>
              <div className="text-sm text-[var(--muted)]">{date}</div>
            </article>
          ))}
        </div>
      </section>
      </main>
      <VideoFooter />
    </>
  );
}
