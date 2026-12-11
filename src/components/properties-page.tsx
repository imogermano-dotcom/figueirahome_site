import type { Metadata } from "next";
import type { PropertyFilters } from "@/lib/types";
import { QuickSearch } from "@/components/quick-search";
import { VideoFooter } from "@/components/video-footer";
import { PropertyCard } from "@/components/property-card";
import { getProperties } from "@/lib/properties";
import { loadHome, loadProperty } from "@/i18n/load";
import { localizedPath, type Locale } from "@/lib/i18n";

// /imoveis nos 3 idiomas; filtros usam sempre os valores portugueses.
export async function propertiesMetadata(locale: Locale): Promise<Metadata> {
  const t = await loadProperty(locale);
  return { title: t.listTitle, description: t.listDescription, alternates: { canonical: localizedPath("/imoveis", locale) } };
}

export async function PropertiesPage({ locale, filters }: { locale: Locale; filters: PropertyFilters }) {
  const [t, home] = await Promise.all([loadProperty(locale), loadHome(locale)]);
  // Lista renderizada no servidor: antes era carregada no browser depois da hidratação
  // (CLS 0,32 e LCP 2,2s no GTmetrix, 2026-10-08) e o HTML chegava sem imóveis.
  const properties = await getProperties(filters);
  return (
    <>
      <main className="bg-[var(--offwhite)] pt-28">
        <section className="container pb-10">
          <h1 className="section-title font-body-heading">{t.listTitle}</h1>
          <p className="mt-3 max-w-2xl leading-7 text-[var(--muted)]">{t.intro}</p>
          {t.dataNotice ? <p className="mt-2 max-w-2xl text-sm italic text-[var(--muted)]">{t.dataNotice}</p> : null}
          <div className="mt-8 rounded-md border border-[var(--border)] bg-white p-5"><QuickSearch compact t={home.quickSearch} locale={locale} /></div>
        </section>
        <section className="container pb-16">
          <div className="mb-5 text-sm font-bold text-[var(--muted)]">{properties.length}{` ${t.results}`}</div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {properties.map((property, index) => <PropertyCard key={property.id} property={property} priority={index < 3} viewLabel={home.featured.card} locale={locale} statuses={t.statuses} />)}
          </div>
          {properties.length === 0 && <div className="rounded-md border border-[var(--border)] bg-white p-8 text-[var(--muted)]">{t.empty}</div>}
        </section>
      </main>
      <VideoFooter />
    </>
  );
}
