import Link from "next/link";
import { Bath, BedDouble, MapPin, MoveRight, Ruler } from "lucide-react";
import type { Property } from "@/lib/types";
import { localizedArea, localizedCurrency } from "@/lib/translation-format";
import { egoImage, getPrimaryPropertyImage } from "@/lib/property-images";
import type { SiteLocale } from "@/lib/translation-routing";
import { localizedPropertyStatus, localizedPropertyType } from "@/lib/translation-property-labels";

// O cartão só precisa de ~400px: Z640x480 pesa ~1/3 de Z1280x1024 (testado: 82KB vs 256KB).
const cardImageUrl = (url: string) => egoImage(url, "Z640x480");

export function PropertyCard({ property, dark = false, priority = false, locale = "pt", translated = false }: { property: Property; dark?: boolean; priority?: boolean; locale?: SiteLocale; translated?: boolean }) {
  const primaryImage = getPrimaryPropertyImage(property);
  const type = localizedPropertyType(property.type, locale);
  const status = localizedPropertyStatus(property.status, locale);

  return (
    <article lang={locale} className={`zoom-card overflow-hidden rounded-md border transition hover:-translate-y-1 ${dark ? "border-white/10 bg-[var(--navy2)] text-white" : "border-[var(--border)] bg-white text-[var(--text)]"}`}>
      <Link href={`${locale === "pt" ? "" : `/${locale}`}/imoveis/${property.slug}?ref=${encodeURIComponent(property.id)}`} className="block">
        <div className="property-media relative flex h-[210px] items-center justify-center overflow-hidden">
          {primaryImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="zoom-layer h-full w-full object-cover" src={cardImageUrl(primaryImage.url)} lang={primaryImage.alt ? "pt-PT" : translated ? (locale === "en" ? "en-GB" : locale === "fr" ? "fr-FR" : "pt-PT") : "pt-PT"} alt={primaryImage.alt || property.title} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} />
          ) : (
            <PropertyFallback property={property} displayType={type.text} typeLanguage={type.translated ? (locale === "en" ? "en-GB" : "fr-FR") : "pt-PT"} />
          )}
          <span lang={status.translated ? (locale === "en" ? "en-GB" : "fr-FR") : "pt-PT"} className="absolute left-3 top-3 rounded-sm bg-[var(--gold)] px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-white">
            {status.text}
          </span>
        </div>
        <div className="p-5">
          <div className="mb-2 flex items-center justify-between gap-3 text-xs font-extrabold uppercase tracking-[1.5px] text-[var(--gold-l)]"><span lang={type.translated ? (locale === "en" ? "en-GB" : "fr-FR") : "pt-PT"}>{type.text}</span><span className={dark ? "text-white/55" : "text-[var(--muted)]"}>Ref. {property.id}</span></div>
          <h3 lang={translated ? (locale === "en" ? "en-GB" : locale === "fr" ? "fr-FR" : "pt-PT") : "pt-PT"} className="property-card-title mb-2 text-lg font-extrabold leading-snug">{property.title}</h3>
          <p className={`mb-4 flex items-start gap-2 text-sm ${dark ? "text-white/60" : "text-[var(--muted)]"}`}>
            <MapPin size={16} className="mt-0.5 shrink-0" /> {property.location}
          </p>
          <div className={`flex items-end justify-between border-t pt-4 ${dark ? "border-white/10" : "border-[var(--border)]"}`}>
            <div>
              <div className="text-xl font-extrabold">{localizedCurrency(property.price, locale)}</div>
              <div className={`mt-2 flex flex-wrap gap-3 text-sm ${dark ? "text-white/60" : "text-[var(--muted)]"}`}>
                <span className="inline-flex items-center gap-1"><BedDouble size={15} />{property.bedrooms ?? "-"}</span>
                <span className="inline-flex items-center gap-1"><Bath size={15} />{property.bathrooms ?? "-"}</span>
                <span className="inline-flex items-center gap-1"><Ruler size={15} />{localizedArea(property.area_sqm, locale)}</span>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-sm border border-[rgba(201,148,58,0.5)] px-3 py-2 text-sm font-extrabold text-[var(--gold-l)]">
              {locale === "en" ? "View" : locale === "fr" ? "Voir" : "Ver"} <MoveRight size={15} />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

function PropertyFallback({ property, displayType, typeLanguage }: { property: Property; displayType:string; typeLanguage:string }) {
  return (
    <div className="property-fallback zoom-layer h-full w-full">
      <div className="property-fallback-content">
        <span lang={typeLanguage}>{displayType}</span>
        <strong>{property.location}</strong>
      </div>
    </div>
  );
}
