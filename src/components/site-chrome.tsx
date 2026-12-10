"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Globe2, Menu, X } from "lucide-react";
import { createContext, useContext, useEffect, useId, useState } from "react";
import { clsx } from "clsx";
import { GoogleTranslate } from "@/components/google-translate";
import { localeNames, locales, localizedPath, type Locale } from "@/lib/i18n";
import type { ChromeDict } from "@/i18n/pt/chrome";

const paths = ["/", "/imoveis", "/quem-somos", "/servicos", "/recrutamento", "/blog"];

// Idioma e textos partilhados (rodapé, preferências de cookies) para os componentes dentro do SiteChrome.
const ChromeContext = createContext<{ locale: Locale; t: ChromeDict } | null>(null);

export function useChrome() {
  const value = useContext(ChromeContext);
  if (!value) throw new Error("useChrome fora do SiteChrome");
  return value;
}

function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const id = useId();
  const pathname = usePathname();
  return (
    <div className="language-switcher">
      <label className="sr-only" htmlFor={id}>{label}</label>
      <Globe2 aria-hidden="true" size={16} strokeWidth={2} />
      <select id={id} value={locale} onChange={(event) => {
        const target = event.target.value;
        // Root layouts diferentes: navegação completa.
        if ((locales as readonly string[]).includes(target)) window.location.assign(localizedPath(pathname + window.location.search, target as Locale));
      }}>
        {locales.map((code) => <option key={code} value={code}>{localeNames[code]}</option>)}
      </select>
    </div>
  );
}

export function SiteChrome({ children, locale, t }: { children: React.ReactNode; locale: Locale; t: ChromeDict }) {
  const pathname = usePathname();
  const home = localizedPath("/", locale);
  const [scrolled, setScrolled] = useState(pathname !== home);
  const [open, setOpen] = useState(false);
  const solid = pathname !== home;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20 || solid);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [solid]);

  const useNavyWordmark = scrolled || solid;
  const links = paths.map((path, i) => [t.nav.links[i], localizedPath(path, locale)]);
  const contact = localizedPath("/contacto", locale);
  // ponytail: o seletor do Google mantém-se no português até haver páginas en/fr revistas (fatia 1, decisão 1).
  const switcher = locale === "pt" ? <GoogleTranslate /> : <LanguageSwitcher locale={locale} label={t.nav.language} />;

  return <ChromeContext.Provider value={{ locale, t }}><nav className={clsx("site-nav", scrolled && "scrolled", solid && "solid")}><div className="nav-inner"><Link prefetch={false} href={home} className="nav-logo mr-auto" aria-label="Figueira Home"><Image src="/logo-figueirahome-2026.webp" alt="Figueira Home" width={2048} height={853} priority className="nav-logo-image" />{useNavyWordmark && <Image src="/logo-figueirahome-2026.webp" alt="" aria-hidden="true" width={2048} height={853} className="nav-logo-image nav-logo-wordmark-navy" />}</Link><div className="hidden items-center md:flex">{links.map(([label, href]) => <Link prefetch={false} key={href} href={href} className={clsx("nav-link", pathname === href && "active")}>{label}</Link>)}</div><div className="ml-3 hidden md:block">{switcher}</div><Link prefetch={false} href={contact} className="btn btn-primary ml-4 hidden md:inline-flex">{t.nav.contact}</Link><button className="ml-3 inline-flex md:hidden" aria-label={t.nav.openMenu} onClick={() => setOpen(true)}><Menu size={28} /></button></div></nav>{open && <div className="fixed inset-0 z-[100] bg-[rgba(13,43,78,0.96)] p-6 text-white md:hidden"><button className="ml-auto flex" aria-label={t.nav.closeMenu} onClick={() => setOpen(false)}><X size={30} /></button><div className="mt-10 grid gap-3"><div className="border-b border-white/15 py-3">{switcher}</div>{links.map(([label, href]) => <Link prefetch={false} key={href} href={href} className="border-b border-white/15 py-4 text-xl font-bold" onClick={() => setOpen(false)}>{label}</Link>)}<Link prefetch={false} href={contact} className="btn btn-gold mt-4" onClick={() => setOpen(false)}>{t.nav.contact}</Link></div></div>}{children}</ChromeContext.Provider>;
}
