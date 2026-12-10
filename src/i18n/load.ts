import type { ChromeDict } from "@/i18n/pt/chrome";
import type { Locale } from "@/lib/i18n";

// Import preguiçoso: cada idioma só carrega o seu dicionário (regra do Worker: nada de dados grandes no top-level).
const chrome: Record<Locale, () => Promise<{ default: ChromeDict }>> = {
  pt: () => import("@/i18n/pt/chrome"),
  en: () => import("@/i18n/en/chrome"),
  fr: () => import("@/i18n/fr/chrome")
};

export async function loadChrome(locale: Locale): Promise<ChromeDict> {
  return (await chrome[locale]()).default;
}
