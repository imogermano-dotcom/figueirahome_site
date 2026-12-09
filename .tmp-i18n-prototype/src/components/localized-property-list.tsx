import { PropertyCard } from "@/components/property-card";
import { VideoFooter } from "@/components/video-footer";
import { getProperties } from "@/lib/properties";
import { getLocalizedProperties } from "@/lib/translation-property-server";
import { localizedCurrency } from "@/lib/translation-format";
import { localizedPropertyStatus, localizedPropertyType } from "@/lib/translation-property-labels";
import type { PropertyFilters } from "@/lib/types";

const copy = {
  en: { title:"Properties", reference:"Reference", transaction:"Transaction", allTransactions:"Any transaction", buy:"Buy", rent:"Rent", transfer:"Business transfer", location:"Location", anyArea:"Any area", type:"Property type", anyType:"Any type", apartment:"Apartment", house:"House", land:"Land", commercial:"Commercial", maxPrice:"Maximum price", noLimit:"No limit", bedrooms:"Minimum bedrooms", noMinimum:"No minimum", search:"Search", results:"results", empty:"No properties match the selected filters.", fallback:"Some property information is currently available in Portuguese." },
  fr: { title:"Biens immobiliers", reference:"Référence", transaction:"Transaction", allTransactions:"Toute transaction", buy:"Acheter", rent:"Louer", transfer:"Cession commerciale", location:"Localisation", anyArea:"Toute zone", type:"Type de bien", anyType:"Tout type", apartment:"Appartement", house:"Maison", land:"Terrain", commercial:"Commercial", maxPrice:"Prix maximum", noLimit:"Sans limite", bedrooms:"Chambres minimum", noMinimum:"Sans minimum", search:"Rechercher", results:"résultats", empty:"Aucun bien ne correspond aux filtres sélectionnés.", fallback:"Certaines informations sur les biens sont actuellement disponibles en portugais." },
} as const;

function Field({ label, name, value, options }: { label: string; name: string; value?: string; options: readonly (readonly [string, string])[] }) {
  return <label className="field min-w-[150px] flex-1"><span>{label}</span><select name={name} defaultValue={value ?? ""}>{options.map(([key, text]) => <option key={key} value={key}>{text}</option>)}</select></label>;
}

export async function LocalizedPropertyList({ locale, filters }: { locale: "en" | "fr"; filters: PropertyFilters }) {
  const t = copy[locale];
  const properties = await getProperties(filters);
  const items = (await getLocalizedProperties(properties, locale, "v1")).filter((item) => item !== null);
  return <><main className="bg-[var(--offwhite)] pt-28"><section className="container pb-10"><h1 className="section-title font-body-heading">{t.title}</h1>
    {(!process.env.NEXT_PUBLIC_SUPABASE_URL || !(process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)) && <p role="status" className="mt-4 rounded-md border border-[var(--border)] bg-white p-4">{locale === "en" ? "Local preview: example properties are shown." : "Aperçu local : les biens affichés sont des exemples."}</p>}
    <form action={`/${locale}/imoveis`} className="mt-8 grid gap-4 rounded-md border border-[var(--border)] bg-white p-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <label className="field min-w-[150px] flex-1"><span>{t.reference}</span><input name="referencia" type="search" defaultValue={filters.referencia ?? ""} placeholder="FH-123" /></label>
      <Field label={t.transaction} name="negocio" value={filters.negocio} options={[["",t.allTransactions],["comprar",t.buy],["arrendar",t.rent],["trespassar",t.transfer]]} />
      <Field label={t.location} name="localizacao" value={filters.localizacao} options={[["",t.anyArea],["Figueira da Foz","Figueira da Foz"],["Buarcos","Buarcos"],["Quiaios","Quiaios"],["Coimbra","Coimbra"]]} />
      <Field label={t.type} name="tipo" value={filters.tipo} options={[["",t.anyType],["Apartamento",t.apartment],["Moradia",t.house],["Terreno",t.land],["Comercial",t.commercial]]} />
      <Field label={t.maxPrice} name="preco_max" value={filters.preco_max} options={[["",t.noLimit], ...["100000","200000","300000","500000"].map((value) => [value, localizedCurrency(Number(value), locale)] as const)]} />
      <Field label={t.bedrooms} name="quartos_min" value={filters.quartos_min} options={[["",t.noMinimum],["1","1"],["2","2"],["3","3"],["4","4"]]} />
      {filters.area_min && <input type="hidden" name="area_min" value={filters.area_min} />}{filters.ordem && <input type="hidden" name="ordem" value={filters.ordem} />}
      <button className="btn btn-primary min-h-[54px]" type="submit">{t.search}</button>
    </form></section><section className="container pb-16"><div className="mb-5 text-sm font-bold text-[var(--muted)]">{items.length} {t.results}</div>{items.some((item) => !item.translated || !localizedPropertyType(item.property.type, locale).translated || !localizedPropertyStatus(item.property.status, locale).translated) && <p role="status" className="mb-5">{t.fallback}</p>}<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{items.map((item,index) => <PropertyCard key={item.property.id} property={item.property} locale={locale} translated={item.translated} priority={index < 3} />)}</div>{!items.length && <p className="rounded-md border border-[var(--border)] bg-white p-8 text-[var(--muted)]">{t.empty}</p>}</section></main><VideoFooter /></>;
}
