"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";
import type { Locale } from "@/lib/i18n";

const text = {
  pt: { title: "Minifilme do imóvel", close: "Fechar", closeLabel: "Fechar o vídeo e voltar à apresentação", hintBefore: "Prima", hintAfter: "ou carregue fora do vídeo para voltar à apresentação.", short: "Minifilme", watch: "Ver o minifilme", label: "Ver o minifilme do imóvel" },
  en: { title: "Property film", close: "Close", closeLabel: "Close the video and return to the presentation", hintBefore: "Press", hintAfter: "or click outside the video to return to the presentation.", short: "Film", watch: "Watch the film", label: "Watch the film of property" },
  fr: { title: "Film du bien", close: "Fermer", closeLabel: "Fermer la vidéo et revenir à la présentation", hintBefore: "Appuyez sur", hintAfter: "ou cliquez en dehors de la vidéo pour revenir à la présentation.", short: "Film", watch: "Voir le film", label: "Voir le film du bien" }
};

type VideoRef = { id: string; ref: string; title: string };

const LightboxContext = createContext<{ open: (v: VideoRef) => void; t: (typeof text)["pt"] } | null>(null);

function posterFor(id: string, fallbackLevel: number) {
  if (fallbackLevel === 0) return `https://i.ytimg.com/vi/${id}/oardefault.jpg`;
  if (fallbackLevel === 1) return `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

export function VideoLightboxProvider({ children, locale = "pt" }: { children: React.ReactNode; locale?: Locale }) {
  const t = text[locale];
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
    <LightboxContext.Provider value={{ open, t }}>
      {children}
      {active && (
        <div className="vmodal is-open" role="dialog" aria-modal="true" aria-label={t.title} onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
          <button type="button" className="vmodal__close" onClick={close} aria-label={t.closeLabel}><X size={15} />{` ${t.close}`}</button>
          <div className="vmodal__box">
            <iframe src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(active.id)}?autoplay=1&rel=0&modestbranding=1&playsinline=1`} title={t.title} allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowFullScreen />
          </div>
          <p className="vmodal__hint">{`${t.hintBefore} `}<kbd>Esc</kbd>{` ${t.hintAfter}`}</p>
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
  const { open, t } = useLightbox();
  const [fallbackLevel, setFallbackLevel] = useState(0);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <button type="button" className="video" disabled aria-hidden="true"><span className="video__ph">{t.short}<br />{reference}</span></button>;
  }

  return (
    <button type="button" className="video" aria-label={`${t.label} ${reference}`} onClick={() => open({ id, ref: reference, title })}>
      <img className="video__poster" src={posterFor(id, fallbackLevel)} alt="" loading="lazy" decoding="async" onError={() => (fallbackLevel < 2 ? setFallbackLevel(fallbackLevel + 1) : setFailed(true))} />
      {flag && <span className={`video__flag${flag.toLowerCase() === "vendido" ? " video__flag--vendido" : ""}`}>{flag}</span>}
      <span className="video__scrim" />
      <span className="video__play"><Play size={21} fill="var(--navy)" style={{ marginLeft: 3 }} /></span>
      <span className="video__meta"><span className="video__ref">{reference}</span><span className="video__t">{title}</span></span>
    </button>
  );
}

export function CaseFilmButton({ id, reference, label }: { id: string; reference: string; label: string }) {
  const { open, t } = useLightbox();
  const [fallbackLevel, setFallbackLevel] = useState(0);
  const [failed, setFailed] = useState(false);

  return (
    <button type="button" className="case__film" onClick={() => open({ id, ref: reference, title: label })} aria-label={`${t.label} ${reference}`}>
      <span className="case__film__thumb">
        {!failed && <img src={posterFor(id, fallbackLevel)} alt="" loading="lazy" decoding="async" onError={() => (fallbackLevel < 2 ? setFallbackLevel(fallbackLevel + 1) : setFailed(true))} />}
        <span className="case__film__play"><Play size={11} fill="var(--navy)" /></span>
      </span>
      <span className="case__film__txt"><b>{t.watch}</b><i>{label}</i></span>
    </button>
  );
}
