import type { Metadata } from "next";
import { Bath, BedDouble, Calendar, Car, MapPin, MessageCircle, Ruler, Sun, Zap } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { PropertyGallery } from "@/components/property-gallery";
import { PropertyCard } from "@/components/property-card";
import { PropertyDetailBrowserFallback } from "@/components/property-detail-browser-fallback";
import { PropertyVideo } from "@/components/property-video";
import { VideoFooter } from "@/components/video-footer";
import { formatArea, formatCurrency, initials } from "@/lib/format";
import { fixedPhone, phoneCallCost } from "@/lib/contact-details";
import { getProperties, getPropertyBySlug } from "@/lib/properties";
import { getPrimaryPropertyImage } from "@/lib/property-images";
import { loadChrome, loadHome, loadProperty } from "@/i18n/load";
import { localizedPath, type Locale } from "@/lib/i18n";

// /imoveis/[slug] nos 3 idiomas. Dados do imóvel (título, descrição, tipo, zona) ficam em pt (eGO).

export async function propertyMetadata(locale: Locale, slug: string, ref?: string): Promise<Metadata> {
  const [property, t] = await Promise.all([getPropertyBySlug(slug, ref), loadProperty(locale)]);
  if (!property) return { title: t.notFound };

  const summary = [property.type, `${t.in} ${property.location}`, property.area_sqm ? formatArea(property.area_sqm) : null, formatCurrency(property.price)]
    .filter(Boolean)
    .join(", ");

  return {
    title: property.title,
    description: `${summary}.`,
    alternates: { canonical: localizedPath(`/imoveis/${slug}`, locale) }
  };
}

export async function PropertyDetailPage({ locale, slug, reference: ref }: { locale: Locale; slug: string; reference?: string }) {
  const [property, t, chrome, home] = await Promise.all([getPropertyBySlug(slug, ref), loadProperty(locale), loadChrome(locale), loadHome(locale)]);
  const costLabels = locale === "pt" ? undefined : chrome.footer;
  if (!property) return <PropertyDetailBrowserFallback slug={slug} reference={ref} t={t} costLabels={costLabels} />;

  const similar = (await getProperties({ tipo: property.type.split(" ")[0] }))
    .filter((item) => item.id !== property.id)
    .slice(0, 3);
  const primaryImage = getPrimaryPropertyImage(property);
  const mapLocation = property.map_location || property.location;
  const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(mapLocation)}&output=embed`;

  return (
    <>
      <main className="property-detail pt-28">
        <section className="container">
          {primaryImage ? (
            <PropertyGallery images={property.images || []} title={property.title} t={t.gallery} />
            ) : (
            <div className="property-detail-media relative h-[420px] overflow-hidden rounded-md">
              <div className="property-fallback h-full w-full">
                <div className="property-fallback-content property-fallback-content-large">
                  <span>{property.type}</span>
                  <strong>{property.location}</strong>
                </div>
              </div>
            </div>
          )}
          <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px]">
            <article>
              <p className="text-sm font-extrabold uppercase tracking-[1.5px] text-[var(--gold)]">{property.type}</p>
              <h1 className="section-title mt-2">{property.title}</h1>
              <p className="mt-3 text-sm font-bold text-[var(--muted)]">{`${t.reference}: `}<span className="text-[var(--text)]">{property.id}</span></p>
              <p className="mt-3 flex items-center gap-2 text-[var(--muted)]"><MapPin size={18} />{property.location}</p>
              <div className="mt-6 text-3xl font-extrabold text-[var(--blue)]">{formatCurrency(property.price)}</div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <Info icon={<BedDouble size={20} />} label={t.bedrooms} value={String(property.bedrooms ?? "-")} />
                <Info icon={<Bath size={20} />} label={t.bathrooms} value={String(property.bathrooms ?? "-")} />
                <Info icon={<Ruler size={20} />} label={t.area} value={formatArea(property.area_sqm)} />
                <Info icon={<Calendar size={20} />} label={t.status} value={t.statuses[property.status] || property.status} />
                {property.energy_certificate && <Info icon={<Zap size={20} />} label={t.energy} value={property.energy_certificate} noTranslate />}
                {property.has_garage && <Info icon={<Car size={20} />} label={t.garage} value={t.yes} />}
                {property.has_balcony && <Info icon={<Sun size={20} />} label={t.balcony} value={t.yes} />}
              </div>
              <h2 className="mt-10 text-2xl font-extrabold">{t.description}</h2>
              <p className="mt-4 whitespace-pre-line leading-8 text-[var(--muted)]">{property.description}</p>
              {t.dataNotice ? <p className="mt-3 text-sm italic text-[var(--muted)]">{t.dataNotice}</p> : null}
              {property.floor_plans && property.floor_plans.length > 0 && (
                <section className="mt-10" aria-labelledby="floor-plans-title">
                  <p className="text-sm font-extrabold uppercase tracking-[1.5px] text-[var(--gold)]">{t.docs}</p>
                  <h2 id="floor-plans-title" className="mt-2 text-2xl font-extrabold">{t.plans}</h2>
                  <div className="mt-5"><PropertyGallery images={property.floor_plans} title={property.title} contentLabel="planta" t={t.gallery} /></div>
                </section>
              )}
              {property.video_url && <section className="mt-10"><h2 className="text-2xl font-extrabold">{t.video}</h2><div className="mt-4 overflow-hidden rounded-md border border-[var(--border)] bg-[var(--navy)]"><PropertyVideo url={property.video_url} title={property.title} t={t.gallery} /></div></section>}
              {property.visita_virtual_url && <section className="mt-10"><h2 className="text-2xl font-extrabold">{t.virtualTour}</h2><div className="mt-4 overflow-hidden rounded-md border border-[var(--border)] bg-[var(--navy)]"><PropertyVideo url={property.visita_virtual_url} title={`${t.virtualTour}: ${property.title}`} t={t.gallery} /></div></section>}
              <h2 className="mt-10 text-2xl font-extrabold">{t.location}</h2>
              <div className="mt-4 overflow-hidden rounded-md border border-[var(--border)] bg-[var(--offwhite)]">
                <iframe
                  title={`${t.mapTitle} ${property.location}`}
                  src={mapEmbedUrl}
                  className="block h-[320px] w-full border-0 sm:h-[380px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{t.mapNote}</p>
            </article>
            <aside className="grid h-fit gap-6">
              <div className="rounded-md border border-[var(--border)] p-6">
                <h2 className="mb-4 text-xl font-extrabold">{t.contact}</h2>
                <ContactForm source="property_detail" propertyId={property.id} />
              </div>
              {property.agent && (
                <div className="rounded-md border border-[var(--border)] p-6">
                  <h2 className="mb-4 text-xl font-extrabold">{t.agent}</h2>
                  <div className="flex items-center gap-4">
                    {property.agent.photo_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={property.agent.photo_url} alt={property.agent.name} className="h-16 w-16 shrink-0 rounded-full border border-[var(--border)] bg-[var(--navy)] object-cover" />
                    ) : (
                      <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-[var(--navy)] font-extrabold text-white">{initials(property.agent.name)}</div>
                    )}
                    <div>
                      <div className="font-extrabold">{property.agent.name}</div>
                      <div className="text-sm text-[var(--muted)]" translate="no">{(property.agent.role && t.agentRoles[property.agent.role]) || property.agent.role}</div>
                      {property.agent.phone ? <a href={`tel:${property.agent.phone.replace(/\s/g, "")}`} className="mt-1 block text-sm font-bold text-[var(--blue)]">{property.agent.phone}<span className="mt-1 block text-xs font-medium text-[var(--muted)]">{phoneCallCost(property.agent.phone, costLabels)}</span></a> : <div className="mt-3 text-sm"><span className="block font-bold text-[var(--text)]">{t.companyContact}</span><span className="font-bold text-[var(--blue)]">{fixedPhone}</span><span className="mt-1 block text-xs text-[var(--muted)]">{phoneCallCost(fixedPhone, costLabels)}</span></div>}
                    </div>
                  </div>
                  {property.agent.phone && <a href={`https://wa.me/${property.agent.phone.replace(/[^0-9]/g, "")}`} target="_blank" rel="noopener" className="btn btn-outline-dark btn-whatsapp mt-4 w-full justify-center"><MessageCircle size={16} /> WhatsApp</a>}
                </div>
              )}
            </aside>
          </div>
          {similar.length > 0 && (
            <section className="py-16">
              <h2 className="section-title mb-8">{t.similar}</h2>
              <div className="grid gap-6 md:grid-cols-3">{similar.map((item) => <PropertyCard key={item.id} property={item} viewLabel={home.featured.card} locale={locale} statuses={t.statuses} />)}</div>
            </section>
          )}
        </section>
      </main>
      <VideoFooter />
    </>
  );
}

function Info({ icon, label, value, noTranslate }: { icon: React.ReactNode; label: string; value: string; noTranslate?: boolean }) {
  return <div className="rounded-md border border-[var(--border)] p-4">{icon}<div className="mt-2 text-xs font-extrabold uppercase text-[var(--muted)]">{label}</div><div className="font-extrabold" translate={noTranslate ? "no" : undefined}>{value}</div></div>;
}
