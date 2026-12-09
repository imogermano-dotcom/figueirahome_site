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

  const localizedTeam = await getLocalizedTeam(figueiraTeam, "fr", "v1");

  return (
    <>
      <main className="home-page">
      <ScrollEffects />
      <HeroExperience locale="fr" properties={allProperties.map((property) => ({
        id: property.id,
        slug: property.slug,
        title: property.title,
        location: property.location,
        videoUrl: property.video_url || null
      }))} />

      <section className="bg-[var(--navy)] py-20">
        <div className="container">
          <div className="mb-10 grid items-center gap-8 md:grid-cols-[auto_1fr]">
            <h2 className="section-title font-body-heading text-white"><span lang="fr">{"Biens"}</span><br /><span lang="fr">{" en vedette"}</span></h2>
            <p className="max-w-3xl leading-8 text-white/62"><span lang="fr">{"Une sélection des biens publiés : les biens en vedette apparaissent en premier, du plus récent au plus ancien, suivis des autres biens les plus récents."}</span></p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {featured.map((property) => <PropertyCard locale="fr" key={property.id} property={property} dark />)}
          </div>
          <div className="mt-10 text-center">
            <Link href="/fr/imoveis" className="btn btn-outline-light"><span lang="fr">Voir tous les biens</span> (<PropertyTotal initialCount={allProperties.length} />)</Link>
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--border)] bg-[var(--offwhite)] py-10">
        <QuickSearch locale="fr" />
      </section>

      <section className="container py-20">
        <div className="grid items-center gap-14 md:grid-cols-2">
          <div className="fade-left">
            <h2 className="section-title"><span lang="fr">{"Qui sommes-nous"}</span></h2>
            <p className="mt-5 leading-8 text-[var(--muted)]"><span lang="fr">{"Figueira Home a vu le jour en 2009 avec l'objectif de faire la différence sur le marché immobilier local. Nous misons sur des méthodes de travail innovantes, une technologie numérique avancée et une approche transparente."}</span></p>
            <p className="mt-4 leading-8 text-[var(--muted)]"><span lang="fr">{"Nous sommes une équipe locale, agréée par l'IMPIC (AMI 7968), qui connaît chaque quartier, chaque rue et chaque secteur de Figueira da Foz."}</span></p>
            <div className="mt-8 flex flex-wrap gap-8">
              {[[300, "Familles satisfaites"], [15, "Années d'expérience"], [500, "Transactions"]].map(([n, label]) => (
                <div key={String(label)}>
                  <div className="display-font text-3xl font-extrabold text-[var(--blue)]"><span className="count-num" data-count={n}>{n}</span><span className="text-[var(--gold)]">+</span></div>
                  <div className="text-sm font-bold text-[var(--muted)]"><span lang="fr">{label}</span></div>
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
                lang="fr" alt="Carte de Figueira da Foz avec une maison, un drone et une visite virtuelle"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-[260px_1fr]">
          <div>
            <h2 className="section-title"><span lang="fr">{"Ce n'est pas seulement mettre le bien en vente"}</span></h2>
            <p className="mt-4 leading-7 text-[var(--muted)]"><span lang="fr">{"Technologie, transparence et engagement total dans votre projet immobilier."}</span></p>
          </div>
          <div className="fade grid gap-6 sm:grid-cols-2">
            {[
              [Camera, "Photographie professionnelle", "Photos et vidéos de haute qualité, incluant des prises de vues aériennes par drone."],
              [BarChart3, "Estimation de marché", "Analyse rigoureuse de la valeur réelle de votre bien, fondée sur le marché local actuel."],
              [Megaphone, "Marketing digital", "Présence sur les portails immobiliers, Google Ads, les réseaux sociaux et l'e-mailing."],
              [ClipboardList, "Gestion documentaire", "Nous nous occupons de la documentation et de la préparation de l'acte de vente."]
            ].map(([Icon, title, desc]) => (
              <div key={String(title)} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded border border-[var(--border)] bg-[var(--offwhite)]"><Icon size={20} /></span>
                <div><h3 className="font-extrabold"><span lang="fr">{String(title)}</span></h3><p className="mt-1 text-sm leading-6 text-[var(--muted)]"><span lang="fr">{String(desc)}</span></p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--navy)] pb-16">
        <div className="container grid gap-6 md:grid-cols-3">
          {[
            [Home, "Acheter un bien", "Plus de 78 biens à Figueira da Foz. Appartements, maisons, terrains et locaux commerciaux.", "Découvrir les biens", "/imoveis", "/services/comprar-imovel.webp"],
            [ShieldCheck, "Vendre votre bien", "Estimation gratuite, photographie professionnelle, drone et marketing digital avancé.", "En savoir plus", "/contacto?pedido=avaliacao", "/services/vender-imovel.webp"],
            [KeyRound, "Louer ou céder un fonds de commerce", "Médiation de locations et de cessions de fonds de commerce. Procédure simple, documentée et rapide.", "Voir les biens disponibles", "/imoveis?negocio=arrendar", "/services/arrendar-trespassar.webp"]
          ].map(([Icon, title, desc, cta, href, image], index) => (
            <article key={String(title)} className="fade zoom-card rounded-md border border-white/10 bg-[var(--navy2)] text-white transition hover:-translate-y-1 hover:shadow-2xl" style={{ transitionDelay: `${index * 0.1}s` }}>
              <div className="service-media h-44 overflow-hidden" style={{ backgroundImage: `linear-gradient(90deg, rgba(5, 20, 38, 0.52), rgba(5, 20, 38, 0.08)), url(${image})` }}>
                <div className="zoom-layer grid h-full w-full place-items-center">
                  <Icon size={42} strokeWidth={1.6} />
                </div>
              </div>
              <div className="p-6">
                <div className="mb-4 flex items-start justify-between gap-4">
                  <h2 className="display-font text-xl font-extrabold"><span lang="fr">{String(title)}</span></h2>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded bg-[rgba(21,101,192,0.25)]"><Icon size={20} /></span>
                </div>
                <p className="mb-5 text-sm leading-7 text-white/62"><span lang="fr">{String(desc)}</span></p>
                <Link href={localizeHref(String(href), "fr")} className="inline-flex items-center gap-2 rounded-sm border border-white/25 px-4 py-2 text-sm font-bold"><span lang="fr">{String(cta)}</span> <MoveRight size={15} /></Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[var(--offwhite)] py-16">
        <div className="container">
          <h2 className="section-title mb-8"><span lang="fr">{"Notre équipe"}</span></h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {localizedTeam.map(({ member, translated }) => (
              <Link key={member.id} href={`/fr/consultores/${member.id}`} className="fade group rounded-md border border-[var(--border)] bg-white p-6 text-center transition hover:-translate-y-1 hover:border-[var(--gold)]">
                <div className="relative mx-auto mb-4 h-20 w-20 overflow-hidden rounded-full border-[3px] border-[var(--blue)] bg-[var(--offwhite)]"><Image src={member.photo_url} lang="fr" alt={"Portrait de " + member.name} fill sizes="80px" className={member.id === "leticia-carvalho" ? "rounded-full object-cover object-[center_30%] p-1" : "object-contain p-1"} /></div>
                <h3 className="font-extrabold group-hover:text-[var(--blue)]">{member.name}</h3>
                <p className="mt-1 text-xs font-extrabold uppercase tracking-wide text-[var(--blue)]" lang={translated ? "fr" : "pt-PT"}>{member.role}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-16">
        <h2 className="section-title mb-8 text-center"><span lang="fr">{"Ce que disent nos clients"}</span></h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            ["Ana Carvalho", "Vendeuse - Mars 2025", "L'équipe de Figueira Home a été exceptionnelle. Nous avons vendu l'appartement en moins de 3 semaines."],
            ["Ricardo Silva", "Acheteur - Janvier 2025", "Nous avons trouvé la maison de nos rêves à Quiaios. La démarche s'est déroulée en toute sérénité."],
            ["Luísa Monteiro", "Vendeuse - Novembre 2024", "Les photos par drone de mon bien étaient impressionnantes. Des professionnels d'excellence."]
          ].map(([name, date, text]) => (
            <article key={name} className="fade rounded-md border border-[var(--border)] p-6">
              <div lang="fr" className="mb-4 text-[var(--gold)]" aria-label="5 étoiles">★★★★★</div>
              <p className="leading-7 text-[var(--muted)]">&quot;<span lang="fr">{text}</span>&quot;</p>
              <div className="mt-5 font-extrabold">{name}</div>
              <div className="text-sm text-[var(--muted)]"><span lang="fr">{date}</span></div>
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
