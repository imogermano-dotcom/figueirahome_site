// Generated partial preview; drafts remain unreviewed.
import { getLocalizedTeam } from "@/lib/translation-team-server";
import { localizedPath } from "@/lib/translation-routing";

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



export default async function HomePage() {
  const [featured, allProperties] = await Promise.all([
    getFeaturedProperties(3),
    getProperties()
  ]);

  const localizedTeam = await getLocalizedTeam(figueiraTeam, "en", "v1");

  return (
    <>
      <main className="home-page">
      <ScrollEffects />
      <HeroExperience locale="en" properties={allProperties.map((property) => ({
        id: property.id,
        slug: property.slug,
        title: property.title,
        location: property.location,
        videoUrl: property.video_url || null
      }))} />

      <section className="bg-[var(--navy)] py-20">
        <div className="container">
          <div className="mb-10 grid items-center gap-8 md:grid-cols-[auto_1fr]">
            <h2 className="section-title font-body-heading text-white"><span lang="en">{"Featured"}</span><br /><span lang="en">{" Properties"}</span></h2>
            <p className="max-w-3xl leading-8 text-white/62"><span lang="en">{"A selection of published properties: featured listings appear first, from most recent to oldest, followed by the remaining most recent properties."}</span></p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {featured.map((property) => <PropertyCard locale="en" key={property.id} property={property} dark />)}
          </div>
          <div className="mt-10 text-center">
            <Link href="/en/imoveis" className="btn btn-outline-light"><span lang="en">View all properties</span> (<PropertyTotal initialCount={allProperties.length} />)</Link>
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--border)] bg-[var(--offwhite)] py-10">
        <QuickSearch locale="en" />
      </section>

      <section className="container py-20">
        <div className="grid items-center gap-14 md:grid-cols-2">
          <div className="fade-left">
            <h2 className="section-title"><span lang="en">{"Who We Are"}</span></h2>
            <p className="mt-5 leading-8 text-[var(--muted)]"><span lang="en">{"Figueira Home was founded in 2009 with the aim of making a difference in the local property market. We are committed to innovative working methods, advanced digital technology and a transparent approach."}</span></p>
            <p className="mt-4 leading-8 text-[var(--muted)]"><span lang="en">{"We are a local team, licensed by IMPIC (AMI 7968), with knowledge of every area, street and neighbourhood of Figueira da Foz."}</span></p>
            <div className="mt-8 flex flex-wrap gap-8">
              {[[300, "Satisfied families"], [15, "Years of experience"], [500, "Transactions"]].map(([n, label]) => (
                <div key={String(label)}>
                  <div className="display-font text-3xl font-extrabold text-[var(--blue)]"><span className="count-num" data-count={n}>{n}</span><span className="text-[var(--gold)]">+</span></div>
                  <div className="text-sm font-bold text-[var(--muted)]"><span lang="en">{label}</span></div>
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
                lang="en" alt="Map of Figueira da Foz with a house, drone and virtual tour"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-[260px_1fr]">
          <div>
            <h2 className="section-title"><span lang="en">{"It is not just about putting the house up for sale"}</span></h2>
            <p className="mt-4 leading-7 text-[var(--muted)]"><span lang="en">{"Technology, transparency and total dedication to your property process."}</span></p>
          </div>
          <div className="fade grid gap-6 sm:grid-cols-2">
            {[
              [Camera, "Professional Photography", "High-quality photo and video, including drone footage for aerial capture."],
              [BarChart3, "Market Valuation", "Rigorous analysis of the true value of your property based on the current local market."],
              [Megaphone, "Digital Marketing", "Presence on property portals, Google Ads, social media and email marketing."],
              [ClipboardList, "Document Management", "We handle the paperwork and preparation for the escritura."]
            ].map(([Icon, title, desc]) => (
              <div key={String(title)} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded border border-[var(--border)] bg-[var(--offwhite)]"><Icon size={20} /></span>
                <div><h3 className="font-extrabold"><span lang="en">{String(title)}</span></h3><p className="mt-1 text-sm leading-6 text-[var(--muted)]"><span lang="en">{String(desc)}</span></p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--navy)] pb-16">
        <div className="container grid gap-6 md:grid-cols-3">
          {[
            [Home, "Buy a Property", "Over 78 properties in Figueira da Foz. Apartments, houses, plots and commercial premises.", "Explore Properties", "/imoveis", "/services/comprar-imovel.webp"],
            [ShieldCheck, "Sell Your Property", "Free valuation, professional photography, drone and advanced digital marketing.", "Learn More", "/contacto?pedido=avaliacao", "/services/vender-imovel.webp"],
            [KeyRound, "Let or Transfer a Business", "Brokerage for lettings and business transfers. A simple, documented and swift process.", "View Available Listings", "/imoveis?negocio=arrendar", "/services/arrendar-trespassar.webp"]
          ].map(([Icon, title, desc, cta, href, image], index) => (
            <article key={String(title)} className="fade zoom-card rounded-md border border-white/10 bg-[var(--navy2)] text-white transition hover:-translate-y-1 hover:shadow-2xl" style={{ transitionDelay: `${index * 0.1}s` }}>
              <div className="service-media h-44 overflow-hidden" style={{ backgroundImage: `linear-gradient(90deg, rgba(5, 20, 38, 0.52), rgba(5, 20, 38, 0.08)), url(${image})` }}>
                <div className="zoom-layer grid h-full w-full place-items-center">
                  <Icon size={42} strokeWidth={1.6} />
                </div>
              </div>
              <div className="p-6">
                <div className="mb-4 flex items-start justify-between gap-4">
                  <h2 className="display-font text-xl font-extrabold"><span lang="en">{String(title)}</span></h2>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded bg-[rgba(21,101,192,0.25)]"><Icon size={20} /></span>
                </div>
                <p className="mb-5 text-sm leading-7 text-white/62"><span lang="en">{String(desc)}</span></p>
                <Link href={localizeHref(String(href), "en")} className="inline-flex items-center gap-2 rounded-sm border border-white/25 px-4 py-2 text-sm font-bold"><span lang="en">{String(cta)}</span> <MoveRight size={15} /></Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[var(--offwhite)] py-16">
        <div className="container">
          <h2 className="section-title mb-8"><span lang="en">{"Our Team"}</span></h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {localizedTeam.map(({ member, translated }) => (
              <Link key={member.id} href={`/en/consultores/${member.id}`} className="fade group rounded-md border border-[var(--border)] bg-white p-6 text-center transition hover:-translate-y-1 hover:border-[var(--gold)]">
                <div className="relative mx-auto mb-4 h-20 w-20 overflow-hidden rounded-full border-[3px] border-[var(--blue)] bg-[var(--offwhite)]"><Image src={member.photo_url} lang="en" alt={"Portrait of " + member.name} fill sizes="80px" className={member.id === "leticia-carvalho" ? "rounded-full object-cover object-[center_30%] p-1" : "object-contain p-1"} /></div>
                <h3 className="font-extrabold group-hover:text-[var(--blue)]">{member.name}</h3>
                <p className="mt-1 text-xs font-extrabold uppercase tracking-wide text-[var(--blue)]" lang={translated ? "en" : "pt-PT"}>{member.role}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-16">
        <h2 className="section-title mb-8 text-center"><span lang="en">{"What our clients say"}</span></h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            ["Ana Carvalho", "Seller - March 2025", "The Figueira Home team was exceptional. We sold the apartment in under 3 weeks."],
            ["Ricardo Silva", "Buyer - January 2025", "We found our dream home in Quiaios. The process was very smooth."],
            ["Luísa Monteiro", "Seller - November 2024", "The drone photos of my property were impressive. Professionals of excellence."]
          ].map(([name, date, text]) => (
            <article key={name} className="fade rounded-md border border-[var(--border)] p-6">
              <div lang="en" className="mb-4 text-[var(--gold)]" aria-label="5 stars">★★★★★</div>
              <p className="leading-7 text-[var(--muted)]">&quot;<span lang="en">{text}</span>&quot;</p>
              <div className="mt-5 font-extrabold">{name}</div>
              <div className="text-sm text-[var(--muted)]"><span lang="en">{date}</span></div>
            </article>
          ))}
        </div>
      </section>
      </main>
      <VideoFooter />
    </>
  );
}

function localizeHref(href: string, locale: "en" | "fr") { const u = new URL(href, "https://local.invalid"); return localizedPath(u.pathname,u.search,locale); }
