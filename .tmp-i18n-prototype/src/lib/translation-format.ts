import type { SiteLocale } from "./translation-routing";

const locales:Record<SiteLocale, string> = { pt:"pt-PT", en:"en-GB", fr:"fr-FR" };

export function localizedCurrency(value:number, locale:SiteLocale) {
  return new Intl.NumberFormat(locales[locale], { style:"currency", currency:"EUR", maximumFractionDigits:0 }).format(value);
}

export function localizedArea(value:number | null | undefined, locale:SiteLocale) {
  if (!value || value <= 0) return "-";
  return `${new Intl.NumberFormat(locales[locale]).format(value)} m²`;
}
