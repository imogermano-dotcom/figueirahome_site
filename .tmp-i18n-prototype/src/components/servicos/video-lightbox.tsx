"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";
import type { SiteLocale } from "@/lib/translation-routing";

type VideoRef = { id: string; ref: string; title: string };

const text = {
  pt: { title:"Minifilme do imóvel", close:"Fechar", closeLabel:"Fechar o vídeo e voltar à apresentação", hintBefore:"Prima", hintAfter:"ou carregue fora do vídeo para voltar à apresentação.", watch:"Ver o minifilme", label:"Ver o minifilme do imóvel" },
  en: { title:"Property film", close:"Close", closeLabel:"Close the video and return to the presentation", hintBefore:"Press", hintAfter:"or click outside the video to return to the presentation.", watch:"Watch the film", label:"Watch the property film" },
  fr: { title:"Film du bien", close:"Fermer", closeLabel:"Fermer la vidéo et revenir à la présentation", hintBefore:"Appuyez sur", hintAfter:"ou cliquez en dehors de la vidéo pour revenir à la présentation.", watch:"Voir le film", label:"Voir le film du bien" },
} as const;
const LightboxContext = createContext<{open:(v: VideoRef) => void; locale:SiteLocale; contentTranslated:boolean} | null>(null);

function posterFor(id: string, fallbackLevel: number) {
  if (fallbackLevel === 0) return `https://i.ytimg.com/vi/${id}/oardefault.jpg`;
  if (fallbackLevel === 1) return `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

export function VideoLightboxProvider({ children, locale = "pt", contentTranslated = false }: { children: React.ReactNode; locale?: SiteLocale; contentTranslated?: boolean }) {
  const [active, setActive] = useState<VideoRef | null>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const open = useCallback((v: VideoRef) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setActive(v);
  }, []);
  const close = useCallback(() => {
    setActive(null);
    lastFocus.current?.focus?.();
  }, []);

  useEffect(() => {
    if (!active) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; document.removeEventListener("keydown", onKey); };
  }, [active, close]);

  return (
    <LightboxContext.Provider value={{open,locale,contentTranslated}}>
      {children}
      {active && (
        <div lang={locale} className="vmodal is-open" role="dialog" aria-modal="true" aria-label={text[locale].title} onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
          <button type="button" className="vmodal__close" onClick={close} aria-label={text[locale].closeLabel}><X size={15} /> {text[locale].close}</button>
          <div className="vmodal__box">
            <iframe src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(active.id)}?autoplay=1&rel=0&modestbranding=1&playsinline=1`} title={text[locale].title} allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowFullScreen />
          </div>
          <p className="vmodal__hint">{text[locale].hintBefore} <kbd>Esc</kbd> {text[locale].hintAfter}</p>
        </div>
      )}
    </LightboxContext.Provider>
  );
}

function useLightbox() {
  const ctx = useContext(LightboxContext);
  if (!ctx) throw new Error("useLightbox deve ser usado dentro de VideoLightboxProvider");
  return ctx;
}

export function VideoCard({ id, reference, title, flag }: { id: string; reference: string; title: string; flag?: string }) {
  const {open,locale,contentTranslated} = useLightbox();
  const [fallbackLevel, setFallbackLevel] = useState(0);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <button type="button" className="video" disabled aria-hidden="true"><span className="video__ph">{text[locale].title}<br />{reference}</span></button>;
  }

  return (
    <button lang={locale} type="button" className="video" aria-label={`${text[locale].label} ${reference}`} onClick={() => open({ id, ref: reference, title })}>
      <img className="video__poster" src={posterFor(id, fallbackLevel)} alt="" loading="lazy" decoding="async" onError={() => (fallbackLevel < 2 ? setFallbackLevel(fallbackLevel + 1) : setFailed(true))} />
      {flag && <span lang={contentTranslated ? locale : "pt"} className={`video__flag${flag.toLowerCase() === "vendido" ? " video__flag--vendido" : ""}`}>{flag}</span>}
      <span className="video__scrim" />
      <span className="video__play"><Play size={21} fill="var(--navy)" style={{ marginLeft: 3 }} /></span>
      <span className="video__meta"><span className="video__ref">{reference}</span><span className="video__t" lang={contentTranslated ? locale : "pt"}>{title}</span></span>
    </button>
  );
}

export function CaseFilmButton({ id, reference, label }: { id: string; reference: string; label: string }) {
  const {open,locale,contentTranslated} = useLightbox();
  const [fallbackLevel, setFallbackLevel] = useState(0);
  const [failed, setFailed] = useState(false);

  return (
    <button lang={locale} type="button" className="case__film" onClick={() => open({ id, ref: reference, title: label })} aria-label={`${text[locale].label} ${reference}`}>
      <span className="case__film__thumb">
        {!failed && <img src={posterFor(id, fallbackLevel)} alt="" loading="lazy" decoding="async" onError={() => (fallbackLevel < 2 ? setFallbackLevel(fallbackLevel + 1) : setFailed(true))} />}
        <span className="case__film__play"><Play size={11} fill="var(--navy)" /></span>
      </span>
      <span className="case__film__txt"><b>{text[locale].watch}</b><i lang={contentTranslated ? locale : "pt"}>{label}</i></span>
    </button>
  );
}
