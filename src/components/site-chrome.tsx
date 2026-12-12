"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { createContext, useContext, useEffect, useId, useRef, useState } from "react";
import { clsx } from "clsx";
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

// en = Reino Unido (inglês britânico, decisão do projeto). Imagens e não emojis: o Windows não desenha bandeiras emoji.
const flagFile: Record<Locale, string> = { pt: "pt", en: "gb", fr: "fr" };

function Flag({ code }: { code: Locale }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/servicos/flags/${flagFile[code]}.webp`} alt="" aria-hidden="true" width={20} height={15} className="lang-flag" />;
}

function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const id = useId();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  // Root layouts diferentes: navegação completa.
  const go = (target: Locale) => {
    setOpen(false);
    if (target !== locale) window.location.assign(localizedPath(pathname + window.location.search, target));
  };

  return (
    <div className="language-switcher" ref={root}>
      <button type="button" className="lang-btn" aria-haspopup="listbox" aria-expanded={open} aria-controls={id} aria-label={`${label}: ${localeNames[locale]}`} onClick={() => setOpen((v) => !v)}>
        <Flag code={locale} /><span>{localeNames[locale]}</span><ChevronDown aria-hidden="true" size={14} strokeWidth={2.5} />
      </button>
      {open && (
        <ul id={id} role="listbox" aria-label={label} className="lang-list">
          {locales.map((code) => (
            <li key={code} role="option" aria-selected={code === locale} lang={code}>
              <button type="button" onClick={() => go(code)}><Flag code={code} />{localeNames[code]}</button>
            </li>
          ))}
        </ul>
      )}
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
  const switcher = <LanguageSwitcher locale={locale} label={t.nav.language} />;

  return <ChromeContext.Provider value={{ locale, t }}><nav className={clsx("site-nav", scrolled && "scrolled", solid && "solid")}><div className="nav-inner"><Link prefetch={false} href={home} className="nav-logo mr-auto" aria-label="Figueira Home"><Image src="/logo-figueirahome-2026.webp" alt="Figueira Home" width={2048} height={853} priority className="nav-logo-image" />{useNavyWordmark && <Image src="/logo-figueirahome-2026.webp" alt="" aria-hidden="true" width={2048} height={853} className="nav-logo-image nav-logo-wordmark-navy" />}</Link><div className="hidden items-center md:flex">{links.map(([label, href]) => <Link prefetch={false} key={href} href={href} className={clsx("nav-link", pathname === href && "active")}>{label}</Link>)}</div><div className="ml-3 hidden md:block">{switcher}</div><Link prefetch={false} href={contact} className="btn btn-primary ml-4 hidden md:inline-flex">{t.nav.contact}</Link><button className="ml-3 inline-flex md:hidden" aria-label={t.nav.openMenu} onClick={() => setOpen(true)}><Menu size={28} /></button></div></nav>{open && <div className="fixed inset-0 z-[100] bg-[rgba(13,43,78,0.96)] p-6 text-white md:hidden"><button className="ml-auto flex" aria-label={t.nav.closeMenu} onClick={() => setOpen(false)}><X size={30} /></button><div className="mt-10 grid gap-3"><div className="border-b border-white/15 py-3">{switcher}</div>{links.map(([label, href]) => <Link prefetch={false} key={href} href={href} className="border-b border-white/15 py-4 text-xl font-bold" onClick={() => setOpen(false)}>{label}</Link>)}<Link prefetch={false} href={contact} className="btn btn-gold mt-4" onClick={() => setOpen(false)}>{t.nav.contact}</Link></div></div>}{children}</ChromeContext.Provider>;
}
