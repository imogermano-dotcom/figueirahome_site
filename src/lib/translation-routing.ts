import type { TranslationLocale } from "./translation-contract";

export type SiteLocale = "pt" | TranslationLocale;

/** Preserve the route and query while changing only a recognised locale prefix. */
export function localizedPath(pathname: string, search: string, locale: SiteLocale): string {
  if (!pathname.startsWith("/") || pathname.startsWith("//") || pathname.includes("\\") || /[?#\u0000-\u001f]/.test(pathname)) {
    throw new Error("Invalid pathname");
  }
  if (search && (!search.startsWith("?") || /[#\u0000-\u001f]/.test(search))) throw new Error("Invalid search");
  const withoutLocale = pathname.replace(/^\/(en|fr)(?=\/|$)/, "") || "/";
  const localized = locale === "pt" ? withoutLocale : `/${locale}${withoutLocale === "/" ? "" : withoutLocale}`;
  return localized + search;
}

export function localeFromPath(pathname: string): SiteLocale {
  const match = /^\/(en|fr)(?=\/|$)/.exec(pathname);
  return match ? match[1] as TranslationLocale : "pt";
}
