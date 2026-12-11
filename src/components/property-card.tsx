import Link from "next/link";
import { Bath, BedDouble, MapPin, MoveRight, Ruler } from "lucide-react";
import type { Property } from "@/lib/types";
import { formatArea, formatCurrency } from "@/lib/format";
import { egoImage, getPrimaryPropertyImage } from "@/lib/property-images";
import { localizedPath, type Locale } from "@/lib/i18n";

// O cartão só precisa de ~400px: Z640x480 pesa ~1/3 de Z1280x1024 (testado: 82KB vs 256KB).
const cardImageUrl = (url: string) => egoImage(url, "Z640x480");

// en/fr: `statuses` traduz a disponibilidade do eGO; título, tipo e zona ficam em português.
export function PropertyCard({ property, dark = false, priority = false, viewLabel = "Ver", locale = "pt", statuses = {} }: { property: Property; dark?: boolean; priority?: boolean; viewLabel?: string; locale?: Locale; statuses?: Record<string, string> }) {
  const primaryImage = getPrimaryPropertyImage(property);

  return (
    <article className={`zoom-card overflow-hidden rounded-md border transition hover:-translate-y-1 ${dark ? "border-white/10 bg-[var(--navy2)] text-white" : "border-[var(--border)] bg-white text-[var(--text)]"}`}>
      <Link prefetch={false} href={localizedPath(`/imoveis/${property.slug}?ref=${encodeURIComponent(property.id)}`, locale)} className="block">
        <div className="property-media relative flex h-[210px] items-center justify-center overflow-hidden">
          {primaryImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="zoom-layer h-full w-full object-cover" src={cardImageUrl(primaryImage.url)} alt={primaryImage.alt || property.title} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} />
          ) : (
            <PropertyFallback property={property} />
          )}
          <span className="absolute left-3 top-3 rounded-sm bg-[var(--gold)] px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-white">
            {statuses[property.status] || property.status}
          </span>
        </div>
        <div className="p-5">
          <div className="mb-2 flex items-center justify-between gap-3 text-xs font-extrabold uppercase tracking-[1.5px] text-[var(--gold-l)]"><span>{property.type}</span><span className={dark ? "text-white/55" : "text-[var(--muted)]"}>Ref. {property.id}</span></div>
          <h3 className="property-card-title mb-2 text-lg font-extrabold leading-snug">{property.title}</h3>
          <p className={`mb-4 flex items-start gap-2 text-sm ${dark ? "text-white/60" : "text-[var(--muted)]"}`}>
            <MapPin size={16} className="mt-0.5 shrink-0" /> {property.location}
          </p>
          <div className={`flex items-end justify-between border-t pt-4 ${dark ? "border-white/10" : "border-[var(--border)]"}`}>
            <div>
              <div className="text-xl font-extrabold">{formatCurrency(property.price)}</div>
              <div className={`mt-2 flex flex-wrap gap-3 text-sm ${dark ? "text-white/60" : "text-[var(--muted)]"}`}>
                <span className="inline-flex items-center gap-1"><BedDouble size={15} />{property.bedrooms ?? "-"}</span>
                <span className="inline-flex items-center gap-1"><Bath size={15} />{property.bathrooms ?? "-"}</span>
                <span className="inline-flex items-center gap-1"><Ruler size={15} />{formatArea(property.area_sqm)}</span>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-sm border border-[rgba(201,148,58,0.5)] px-3 py-2 text-sm font-extrabold text-[var(--gold-l)]">
              {`${viewLabel} `}<MoveRight size={15} />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

function PropertyFallback({ property }: { property: Property }) {
  return (
    <div className="property-fallback zoom-layer h-full w-full">
      <div className="property-fallback-content">
        <span>{property.type}</span>
        <strong>{property.location}</strong>
      </div>
    </div>
  );
}
