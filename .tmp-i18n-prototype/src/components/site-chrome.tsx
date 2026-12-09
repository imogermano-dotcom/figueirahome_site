"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Globe2, Menu, X } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { clsx } from "clsx";
import { localizedPath, type SiteLocale } from "@/lib/translation-routing";

const copy = {
  pt: { links: ["Home", "Imóveis", "Quem Somos", "Quero Vender", "Recrutamento", "Blog"], contact: "Contacto", open: "Abrir menu", close: "Fechar menu", language: "Idioma do site" },
  en: { links: ["Home", "Properties", "About Us", "Sell With Us", "Careers", "Blog"], contact: "Contact", open: "Open menu", close: "Close menu", language: "Website language" },
  fr: { links: ["Accueil", "Biens", "Qui sommes-nous", "Vendre avec nous", "Recrutement", "Blog"], contact: "Contact", open: "Ouvrir le menu", close: "Fermer le menu", language: "Langue du site" },
} as const;
const paths = ["/", "/imoveis", "/quem-somos", "/servicos", "/recrutamento", "/blog"] as const;

function LanguageSwitcher({ locale, pathname }: { locale: SiteLocale; pathname: string }) {
  const id = useId();
  return <div className="language-switcher"><label className="sr-only" htmlFor={id}>{copy[locale].language}</label><Globe2 aria-hidden="true" size={16} strokeWidth={2} /><select id={id} value={locale} onChange={(event) => {
    const target = event.target.value;
    if (target === "pt" || target === "en" || target === "fr") window.location.assign(localizedPath(pathname, window.location.search, target));
  }}><option value="pt">Português</option><option value="en">English</option><option value="fr">Français</option></select></div>;
}

export function SiteChrome({ children, locale = "pt" }: { children: React.ReactNode; locale?: SiteLocale }) {
  const pathname = usePathname();
  const home = localizedPath("/", "", locale);
  const [scrolled, setScrolled] = useState(pathname !== home);
  const [open, setOpen] = useState(false);
  const solid = pathname !== home;
  const labels = copy[locale];
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20 || solid);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [solid]);
  const navLinks = paths.map((path, index) => ({ href: localizedPath(path, "", locale), label: labels.links[index] }));
  return <><nav className={clsx("site-nav", scrolled && "scrolled", solid && "solid")}><div className="nav-inner"><Link href={home} className="nav-logo mr-auto" aria-label="Figueira Home"><Image src="/logo-figueirahome-2026.webp" alt="Figueira Home" width={2048} height={853} priority className="nav-logo-image" />{(scrolled || solid) && <Image src="/logo-figueirahome-2026.webp" alt="" aria-hidden="true" width={2048} height={853} className="nav-logo-image nav-logo-wordmark-navy" />}</Link><div className="hidden items-center md:flex">{navLinks.map(({ label, href }) => <Link key={href} href={href} className={clsx("nav-link", pathname === href && "active")}>{label}</Link>)}</div><div className="ml-3 hidden md:block"><LanguageSwitcher locale={locale} pathname={pathname} /></div><Link href={localizedPath("/contacto", "", locale)} className="btn btn-primary ml-4 hidden md:inline-flex">{labels.contact}</Link><button className="ml-3 inline-flex md:hidden" aria-label={labels.open} onClick={() => setOpen(true)}><Menu size={28} /></button></div></nav>{open && <div className="fixed inset-0 z-[100] bg-[rgba(13,43,78,0.96)] p-6 text-white md:hidden"><button className="ml-auto flex" aria-label={labels.close} onClick={() => setOpen(false)}><X size={30} /></button><div className="mt-10 grid gap-3"><div className="border-b border-white/15 py-3"><LanguageSwitcher locale={locale} pathname={pathname} /></div>{navLinks.map(({ label, href }) => <Link key={href} href={href} className="border-b border-white/15 py-4 text-xl font-bold" onClick={() => setOpen(false)}>{label}</Link>)}<Link href={localizedPath("/contacto", "", locale)} className="btn btn-gold mt-4" onClick={() => setOpen(false)}>{labels.contact}</Link></div></div>}{children}</>;
}
