// Idiomas do site: português sem prefixo, inglês e francês em /en e /fr.
export const locales = ["pt", "en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const translatedLocales = ["en", "fr"] as const;

export const htmlLang: Record<Locale, string> = { pt: "pt-PT", en: "en-GB", fr: "fr-FR" };
export const ogLocale: Record<Locale, string> = { pt: "pt_PT", en: "en_GB", fr: "fr_FR" };
export const localeNames: Record<Locale, string> = { pt: "Português", en: "English", fr: "Français" };

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function isTranslatedLocale(value: string): value is (typeof translatedLocales)[number] {
  return (translatedLocales as readonly string[]).includes(value);
}

export function localeFromPath(pathname: string): Locale {
  return (/^\/(en|fr)(?=[/?#]|$)/.exec(pathname)?.[1] as Locale | undefined) ?? "pt";
}

/** Caminho interno (com query/hash) na versão do idioma pedido; troca só o prefixo /en ou /fr. */
export function localizedPath(href: string, locale: Locale): string {
  if (!href.startsWith("/") || href.startsWith("//") || href.includes("\\")) throw new Error(`Caminho inválido: ${href}`);
  const rest = href.replace(/^\/(en|fr)(?=[/?#]|$)/, "") || "/";
  if (locale === "pt") return rest;
  return rest === "/" || /^\/[?#]/.test(rest) ? `/${locale}${rest.slice(1)}` : `/${locale}${rest}`;
}
