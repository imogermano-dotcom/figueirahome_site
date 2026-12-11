import { Search } from "lucide-react";
import { localizedPath, type Locale } from "@/lib/i18n";

export const quickSearchPt = {
  reference: "Referência",
  example: "Ex.: FH-123",
  heading: "Pesquisa Rápida",
  transaction: "Negócio",
  transactions: ["Comprar", "Arrendar", "Trespassar"],
  location: "Localização",
  anyLocation: "Qualquer zona",
  type: "Tipo",
  types: ["Qualquer tipo", "Apartamento", "Moradia", "Terreno", "Comercial"],
  price: "Preço máximo",
  prices: ["Sem limite", "100.000 EUR", "200.000 EUR", "300.000 EUR", "500.000 EUR"],
  bedrooms: "Quartos min.",
  noMinimum: "Sem mínimo",
  search: "Pesquisar"
};

const zones = ["Figueira da Foz", "Buarcos", "Quiaios", "Coimbra"];
const pick = (values: string[], labels: string[]): [string, string][] => values.map((value, i) => [value, labels[i]]);

// Os valores enviados (negocio, tipo, preco_max...) são sempre os portugueses, em qualquer idioma.
export function QuickSearch({ compact = false, t = quickSearchPt, locale = "pt" }: { compact?: boolean; t?: typeof quickSearchPt; locale?: Locale }) {
  return (
    <form action={localizedPath("/imoveis", locale)} className={compact ? "grid gap-4 md:grid-cols-7" : "container flex flex-wrap items-end gap-4"}>
      <label className="field min-w-[150px] flex-1">
        <span>{t.reference}</span>
        <input name="referencia" type="search" placeholder={t.example} />
      </label>
      {!compact && <h2 className="display-font pb-3 text-lg font-extrabold">{t.heading}</h2>}
      <SearchField label={t.transaction} name="negocio" options={pick(["comprar", "arrendar", "trespassar"], t.transactions)} />
      <SearchField label={t.location} name="localizacao" options={[["", t.anyLocation], ...pick(zones, zones)]} />
      <SearchField label={t.type} name="tipo" options={pick(["", "Apartamento", "Moradia", "Terreno", "Comercial"], t.types)} />
      <SearchField label={t.price} name="preco_max" options={pick(["", "100000", "200000", "300000", "500000"], t.prices)} />
      {compact && <SearchField label={t.bedrooms} name="quartos_min" options={[["", t.noMinimum], ...pick(["1", "2", "3", "4"], ["1", "2", "3", "4"])]} />}
      <button className="btn btn-primary min-h-[54px]" type="submit"><Search size={18} />{` ${t.search}`}</button>
    </form>
  );
}

function SearchField({ label, name, options }: { label: string; name: string; options: [string, string][] }) {
  return (
    <label className="field min-w-[150px] flex-1">
      <span>{label}</span>
      <select name={name}>
        {options.map(([value, text]) => <option key={`${name}-${value}`} value={value}>{text}</option>)}
      </select>
    </label>
  );
}
