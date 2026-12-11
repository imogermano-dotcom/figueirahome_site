import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RootDocument } from "@/components/root-document";
import { VideoFooter } from "@/components/video-footer";
import { loadChrome } from "@/i18n/load";
import { ogLocale, type translatedLocales } from "@/lib/i18n";

// Código partilhado pelas rotas app/en/* e app/fr/* (cada ficheiro lá só chama isto com o idioma).
// Pastas estáticas em vez de app/[lang]: com [lang], qualquer 1.º segmento desconhecido (/wp-login.php)
// passava a renderizar o layout de idioma a pedido em vez do global-not-found em cache, e
// dynamicParams=false não serve porque o Next o aplica às rotas filhas (imóveis dinâmicos dariam 404).
type TranslatedLocale = (typeof translatedLocales)[number];

export async function langMetadata(locale: TranslatedLocale): Promise<Metadata> {
  const { meta } = await loadChrome(locale);
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://figueirahome.pt"),
    title: { default: meta.title, template: "%s | Figueira Home" },
    description: meta.description,
    // Nada em en/fr é indexado até haver páginas revistas (cada página revista sobrepõe isto).
    robots: { index: false, follow: true },
    openGraph: { title: meta.title, description: meta.description, locale: ogLocale[locale], type: "website", images: ["/og-image.jpg"] }
  };
}

export async function LangLayout({ locale, children }: { locale: TranslatedLocale; children: React.ReactNode }) {
  return <RootDocument locale={locale} t={await loadChrome(locale)}>{children}</RootDocument>;
}

// Páginas ainda sem tradução revista: aviso + ligação para a versão portuguesa (noindex vem do layout).
// Secções ainda sem tradução (a home e /contacto já têm rotas próprias em app/en e app/fr).
export const untranslatedSections = ["imoveis", "quem-somos", "servicos", "recrutamento", "blog", "empreendimentos", "consultores", "politica-privacidade", "politica-cookies"];
const sections = new Set(untranslatedSections);

export async function UntranslatedPage({ locale, rest }: { locale: TranslatedLocale; rest: string[] }) {
  if (!sections.has(rest[0])) notFound();
  const { fallback } = await loadChrome(locale);
  return (
    <>
      <main className="container pt-32 pb-20">
        <h1 className="section-title">{fallback.title}</h1>
        <p className="mt-4 max-w-2xl text-[var(--muted)]">{fallback.body}</p>
        <Link prefetch={false} href={`/${rest.map(encodeURIComponent).join("/")}`} hrefLang="pt-PT" className="btn btn-primary mt-8">{fallback.link}</Link>
      </main>
      <VideoFooter />
    </>
  );
}
