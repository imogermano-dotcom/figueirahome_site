"use client";

import { reopenCookiePreferences } from "@/lib/consent";
import type { SiteLocale } from "@/lib/translation-routing";

export function CookiePreferencesLink({ locale = "pt" }: { locale?: SiteLocale }) {
  return (
    <button type="button" onClick={reopenCookiePreferences} className="text-inherit">
      {locale === "en" ? "Cookie preferences" : locale === "fr" ? "Préférences des cookies" : "Preferências de Cookies"}
    </button>
  );
}
