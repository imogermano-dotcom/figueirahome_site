import { Search } from "lucide-react";
import { localizedPath, type SiteLocale } from "@/lib/translation-routing";

const copy = {
  pt: {reference:"Referência", example:"Ex.: FH-123", heading:"Pesquisa Rápida", transaction:"Negócio", transactions:["Comprar","Arrendar","Trespassar"], location:"Localização", anyLocation:"Qualquer zona", type:"Tipo", types:["Qualquer tipo","Apartamento","Moradia","Terreno","Comercial"], price:"Preço máximo", noLimit:"Sem limite", bedrooms:"Quartos min.", noMinimum:"Sem mínimo", search:"Pesquisar"},
  en: {reference:"Reference", example:"E.g. FH-123", heading:"Quick Search", transaction:"Transaction", transactions:["Buy","Rent","Business transfer"], location:"Location", anyLocation:"Any area", type:"Type", types:["Any type","Apartment","House","Land","Commercial"], price:"Maximum price", noLimit:"No limit", bedrooms:"Min. bedrooms", noMinimum:"No minimum", search:"Search"},
  fr: {reference:"Référence", example:"Ex. : FH-123", heading:"Recherche rapide", transaction:"Transaction", transactions:["Acheter","Louer","Cession de commerce"], location:"Localisation", anyLocation:"Toute zone", type:"Type", types:["Tout type","Appartement","Maison","Terrain","Local commercial"], price:"Prix maximum", noLimit:"Sans limite", bedrooms:"Chambres min.", noMinimum:"Sans minimum", search:"Rechercher"},
} as const;

export function QuickSearch({ compact = false, locale = "pt" }: { compact?: boolean; locale?: SiteLocale }) {
  const t=copy[locale];
  return (
    <form lang={locale} action={localizedPath("/imoveis","",locale)} className={compact ? "grid gap-4 md:grid-cols-7" : "container flex flex-wrap items-end gap-4"}>
      <label className="field min-w-[150px] flex-1">
        <span>{t.reference}</span>
        <input name="referencia" type="search" placeholder={t.example} />
      </label>
      {!compact && <h2 className="display-font pb-3 text-lg font-extrabold">{t.heading}</h2>}
      <SearchField label={t.transaction} name="negocio" options={["comprar","arrendar","trespassar"].map((value,i)=>[value,t.transactions[i]])} />
      <SearchField label={t.location} name="localizacao" options={[[ "",t.anyLocation],...["Figueira da Foz","Buarcos","Quiaios","Coimbra"].map(value => [value,value] as [string,string])]} />
      <SearchField label={t.type} name="tipo" options={["","Apartamento","Moradia","Terreno","Comercial"].map((value,i)=>[value,t.types[i]])} />
      <SearchField label={t.price} name="preco_max" options={[[ "",t.noLimit],...["100000","200000","300000","500000"].map(value => [value,new Intl.NumberFormat(locale === "en" ? "en-GB" : locale === "fr" ? "fr-FR" : "pt-PT").format(Number(value))+" EUR"] as [string,string])]} />
      {compact && <SearchField label={t.bedrooms} name="quartos_min" options={[[ "",t.noMinimum],...["1","2","3","4"].map(value => [value,value] as [string,string])]} />}
      <button className="btn btn-primary min-h-[54px]" type="submit"><Search size={18} /> {t.search}</button>
    </form>
  );
}

function SearchField({ label, name, options }: { label: string; name: string; options: [string, string][] }) {
  return <label className="field min-w-[150px] flex-1"><span>{label}</span><select name={name}>{options.map(([value,text]) => <option key={`${name}-${value}`} value={value}>{text}</option>)}</select></label>;
}
