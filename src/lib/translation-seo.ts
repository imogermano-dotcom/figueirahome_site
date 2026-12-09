import { localizedPath, localeFromPath, type SiteLocale } from "./translation-routing";
import type { TranslationLocale } from "./translation-contract";

/** Callers may advertise a locale only after its full public page is available
 * and approved. Fallback pages point to PT and are excluded from indexing. */
export function localizedSeo(baseUrl: string, portuguesePath: string, locale: SiteLocale, available: readonly TranslationLocale[]) {
  const base = new URL(baseUrl);
  if ((locale !== "pt" && locale !== "en" && locale !== "fr") || base.protocol !== "https:" || base.username || base.password || base.pathname !== "/" || base.search || base.hash ||
      localeFromPath(portuguesePath) !== "pt") throw new Error("Invalid SEO source");
  // Validate the path even for Portuguese before constructing any absolute URL.
  const pt = new URL(localizedPath(portuguesePath, "", "pt"), base).href;
  const locales = new Set(available);
  if ([...locales].some((item) => item !== "en" && item !== "fr")) throw new Error("Invalid SEO locale");
  const fallback = locale !== "pt" && !locales.has(locale);
  const canonical = fallback ? pt : new URL(localizedPath(portuguesePath, "", locale), base).href;
  const languages: Record<string, string> = { "pt-PT":pt, "x-default":pt };
  if (locales.has("en")) languages["en-GB"] = new URL(localizedPath(portuguesePath, "", "en"), base).href;
  if (locales.has("fr")) languages["fr-FR"] = new URL(localizedPath(portuguesePath, "", "fr"), base).href;
  return { canonical, languages: fallback ? undefined : languages, index: !fallback };
}

/** Entries for reviewed, available pages only; no translated fallback URLs. */
export function localizedSitemapEntries(baseUrl:string, portuguesePath:string, available:readonly TranslationLocale[], lastModified:Date) {
  if (Number.isNaN(lastModified.getTime())) throw new Error("Invalid sitemap date");
  const locales:SiteLocale[] = ["pt", ...new Set(available)];
  return locales.map((locale) => {
    const seo = localizedSeo(baseUrl, portuguesePath, locale, available);
    if (!seo.index || !seo.languages) throw new Error("Unavailable sitemap locale");
    return { url:seo.canonical, lastModified, alternates:{ languages:seo.languages } };
  });
}
