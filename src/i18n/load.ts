import type { BlogDict } from "@/i18n/pt/blog";
import type { ChromeDict } from "@/i18n/pt/chrome";
import type { AboutDict } from "@/i18n/pt/about";
import type { HomeDict } from "@/i18n/pt/home";
import type { ConsultantDict } from "@/i18n/pt/consultant";
import type { PropertyDict } from "@/i18n/pt/property";
import type { RecruitmentDict } from "@/i18n/pt/recruitment";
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

const home: Record<Locale, () => Promise<{ default: HomeDict }>> = {
  pt: () => import("@/i18n/pt/home"),
  en: () => import("@/i18n/en/home"),
  fr: () => import("@/i18n/fr/home")
};

export async function loadHome(locale: Locale): Promise<HomeDict> {
  return (await home[locale]()).default;
}

const about: Record<Locale, () => Promise<{ default: AboutDict }>> = {
  pt: () => import("@/i18n/pt/about"),
  en: () => import("@/i18n/en/about"),
  fr: () => import("@/i18n/fr/about")
};

export async function loadAbout(locale: Locale): Promise<AboutDict> {
  return (await about[locale]()).default;
}

const recruitment: Record<Locale, () => Promise<{ default: RecruitmentDict }>> = {
  pt: () => import("@/i18n/pt/recruitment"),
  en: () => import("@/i18n/en/recruitment"),
  fr: () => import("@/i18n/fr/recruitment")
};

export async function loadRecruitment(locale: Locale): Promise<RecruitmentDict> {
  return (await recruitment[locale]()).default;
}

const consultant: Record<Locale, () => Promise<{ default: ConsultantDict }>> = {
  pt: () => import("@/i18n/pt/consultant"),
  en: () => import("@/i18n/en/consultant"),
  fr: () => import("@/i18n/fr/consultant")
};

export async function loadConsultant(locale: Locale): Promise<ConsultantDict> {
  return (await consultant[locale]()).default;
}

const property: Record<Locale, () => Promise<{ default: PropertyDict }>> = {
  pt: () => import("@/i18n/pt/property"),
  en: () => import("@/i18n/en/property"),
  fr: () => import("@/i18n/fr/property")
};

export async function loadProperty(locale: Locale): Promise<PropertyDict> {
  return (await property[locale]()).default;
}

const blog: Record<Locale, () => Promise<{ default: BlogDict }>> = {
  pt: () => import("@/i18n/pt/blog"),
  en: () => import("@/i18n/en/blog"),
  fr: () => import("@/i18n/fr/blog")
};

export async function loadBlog(locale: Locale): Promise<BlogDict> {
  return (await blog[locale]()).default;
}
