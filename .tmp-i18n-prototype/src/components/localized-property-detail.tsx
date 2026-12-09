import { notFound } from "next/navigation";
import { ContactForm } from "@/components/contact-form";
import { PropertyGallery } from "@/components/property-gallery";
import { PropertyCard } from "@/components/property-card";
import { PropertyVideo } from "@/components/property-video";
import { VideoFooter } from "@/components/video-footer";
import { localizedArea, localizedCurrency } from "@/lib/translation-format";
import { localizedPropertyStatus, localizedPropertyType } from "@/lib/translation-property-labels";
import { fixedPhone, phoneCallCost } from "@/lib/contact-details";
import { getProperties, getPropertyBySlug } from "@/lib/properties";
import { getLocalizedProperties, getLocalizedProperty } from "@/lib/translation-property-server";

const copy = {
  en: { unavailable:"The latest property description is currently available in Portuguese.", reference:"Reference", bedrooms:"Bedrooms", bathrooms:"Bathrooms", area:"Area", status:"Status", energy:"Energy certificate", garage:"Garage", balcony:"Balcony", yes:"Yes", description:"Description", floor:"Floor plans", video:"Property video", virtual:"Virtual tour", location:"Approximate location", mapNote:"The map only shows the approximate area of the property.", contact:"Enquire about this property", agent:"Your contact", company:"Figueira Home contact", fixedCost:"Cost of a call to the Portuguese landline network.", mobileCost:"Cost of a call to the Portuguese mobile network." },
  fr: { unavailable:"La description actuelle du bien est disponible en portugais.", reference:"Référence", bedrooms:"Chambres", bathrooms:"Salles de bains", area:"Surface", status:"État", energy:"Certificat énergétique", garage:"Garage", balcony:"Balcon", yes:"Oui", description:"Description", floor:"Plans du bien", video:"Vidéo du bien", virtual:"Visite virtuelle", location:"Localisation approximative", mapNote:"La carte indique uniquement la zone approximative du bien.", contact:"Demander des informations sur ce bien", agent:"Votre contact", company:"Contact Figueira Home", fixedCost:"Coût d’un appel vers le réseau fixe portugais.", mobileCost:"Coût d’un appel vers le réseau mobile portugais." },
} as const;

export async function LocalizedPropertyDetail({ locale, slug, reference }: { locale: "en" | "fr"; slug: string; reference?: string }) {
  const original = await getPropertyBySlug(slug, reference);
  if (!original || !original.published) notFound();
  const result = await getLocalizedProperty(original, locale, "v1");
  if (!result) notFound();
  const { property, translated } = result;
  const t = copy[locale];
  const language = translated ? (locale === "en" ? "en-GB" : "fr-FR") : "pt-PT";
  const type = localizedPropertyType(property.type, locale);
  const status = localizedPropertyStatus(property.status, locale);
  const mapLocation = property.map_location || property.location;
  const images = (property.images ?? []).filter((image) => image.url.trim());
  const floorPlans = (property.floor_plans ?? []).filter((image) => image.url.trim());
  const number = property.agent?.phone || fixedPhone;
  const cost = phoneCallCost(number);
  const similarOriginal = (await getProperties({ tipo: original.type.split(" ")[0] })).filter((item) => item.id !== original.id).slice(0, 3);
  const similar = (await getLocalizedProperties(similarOriginal, locale, "v1")).filter((item) => item !== null);
  return <><main className="property-detail pt-28"><section className="container">
    {(!process.env.NEXT_PUBLIC_SUPABASE_URL || !(process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)) && <p role="status" className="mb-5 rounded-md border border-[var(--border)] p-4">{locale === "en" ? "Local preview: this is an example property." : "Aperçu local : ce bien est un exemple."}</p>}
    {images.length ? <PropertyGallery images={images} title={property.title} locale={locale} contentLanguage={language} /> : <div className="property-detail-media property-fallback relative h-[420px] overflow-hidden rounded-md"><div className="property-fallback-content property-fallback-content-large"><span lang={type.translated ? (locale === "en" ? "en-GB" : "fr-FR") : "pt-PT"}>{type.text}</span><strong>{property.location}</strong></div></div>}
    <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px]"><article>
      {!translated && <p role="status" className="mb-5 rounded-md border border-[var(--border)] p-4">{t.unavailable}</p>}
      {(!type.translated || !status.translated) && <p role="status" className="mb-5">{locale === "en" ? "Some property details are currently in Portuguese." : "Certains détails du bien sont actuellement en portugais."}</p>}
      <p lang={type.translated ? (locale === "en" ? "en-GB" : "fr-FR") : "pt-PT"} className="text-sm font-extrabold uppercase tracking-[1.5px] text-[var(--gold)]">{type.text}</p>
      <h1 lang={language} className="section-title mt-2">{property.title}</h1>
      <p className="mt-3 text-sm font-bold text-[var(--muted)]">{t.reference}: <span className="text-[var(--text)]">{property.id}</span></p>
      <p className="mt-3 text-[var(--muted)]">{property.location}</p>
      <div className="mt-6 text-3xl font-extrabold text-[var(--blue)]">{localizedCurrency(property.price, locale)}</div>
      <dl className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{[[t.bedrooms,String(property.bedrooms ?? "-")],[t.bathrooms,String(property.bathrooms ?? "-")],[t.area,localizedArea(property.area_sqm, locale)],[t.status,status.text],...(property.energy_certificate ? [[t.energy,property.energy_certificate]] : []),...(property.has_garage ? [[t.garage,t.yes]] : []),...(property.has_balcony ? [[t.balcony,t.yes]] : [])].map(([label,value]) => <div key={label} className="rounded-md border border-[var(--border)] p-4"><dt className="text-xs font-extrabold uppercase text-[var(--muted)]">{label}</dt><dd className="mt-2 font-extrabold" lang={label === t.status && !status.translated ? "pt-PT" : undefined}>{value}</dd></div>)}</dl>
      <h2 className="mt-10 text-2xl font-extrabold">{t.description}</h2><p lang={language} className="mt-4 whitespace-pre-line leading-8 text-[var(--muted)]">{property.description}</p>
      {!!floorPlans.length && <section className="mt-10"><h2 className="text-2xl font-extrabold">{t.floor}</h2><div className="mt-5"><PropertyGallery images={floorPlans} title={property.title} contentLabel="planta" locale={locale} contentLanguage={language} /></div></section>}
      {property.video_url && <section className="mt-10"><h2 className="text-2xl font-extrabold">{t.video}</h2><PropertyVideo url={property.video_url} title={property.title} /></section>}
      {property.visita_virtual_url && <section className="mt-10"><h2 className="text-2xl font-extrabold">{t.virtual}</h2><PropertyVideo url={property.visita_virtual_url} title={t.virtual} /></section>}
      <h2 className="mt-10 text-2xl font-extrabold">{t.location}</h2><iframe title={`${t.location}: ${property.location}`} src={`https://www.google.com/maps?q=${encodeURIComponent(mapLocation)}&output=embed`} className="mt-4 block h-[320px] w-full border-0 sm:h-[380px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /><p className="mt-3 text-sm text-[var(--muted)]">{t.mapNote}</p>
    </article><aside className="grid h-fit gap-6"><div className="rounded-md border border-[var(--border)] p-6"><h2 className="mb-4 text-xl font-extrabold">{t.contact}</h2><ContactForm source="property_detail" propertyId={property.id} locale={locale} /></div>
      {property.agent && <div className="rounded-md border border-[var(--border)] p-6"><h2 className="mb-4 text-xl font-extrabold">{t.agent}</h2><p className="font-extrabold">{property.agent.name}</p>{property.agent.role && <p lang="pt-PT">{property.agent.role}</p>}{!property.agent.phone && <p>{t.company}</p>}<a href={`tel:${number.replace(/\s/g, "")}`} className="font-bold text-[var(--blue)]">{number}</a>{cost && <p className="text-xs text-[var(--muted)]">{cost.includes("fixa") ? t.fixedCost : t.mobileCost}</p>}{property.agent.phone && <a href={`https://wa.me/${property.agent.phone.replace(/[^0-9]/g, "")}`} target="_blank" rel="noopener" className="btn btn-outline-dark mt-4 w-full justify-center">WhatsApp</a>}</div>}
    </aside></div>{!!similar.length && <section className="py-16"><h2 className="section-title mb-8">{locale === "en" ? "Similar properties" : "Biens similaires"}</h2>{similar.some((item) => !item.translated || !localizedPropertyType(item.property.type, locale).translated || !localizedPropertyStatus(item.property.status, locale).translated) && <p role="status" className="mb-5">{locale === "en" ? "Some property information is currently available in Portuguese." : "Certaines informations sur les biens sont actuellement disponibles en portugais."}</p>}<div className="grid gap-6 md:grid-cols-3">{similar.map((item) => <PropertyCard key={item.property.id} property={item.property} locale={locale} translated={item.translated} />)}</div></section>}</section></main><VideoFooter /></>;
}
