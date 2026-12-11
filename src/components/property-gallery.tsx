"use client";

import { ChevronLeft, ChevronRight, Expand, FileText, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import type { PropertyImage } from "@/lib/types";
import ptProperty, { type GalleryDict } from "@/i18n/pt/property";
import { egoImage, egoSrcSet } from "@/lib/property-images";

function isPdfUrl(url: string) {
  return /\.pdf($|\?)/i.test(url);
}

type PropertyGalleryProps = {
  images: PropertyImage[];
  title: string;
  contentLabel?: "fotografia" | "planta";
  t?: GalleryDict;
};

export function PropertyGallery({ images, title, contentLabel = "fotografia", t = ptProperty.gallery }: PropertyGalleryProps) {
  const label = contentLabel === "planta" ? t.plan : t.photo;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const hasMultipleImages = images.length > 1;
  const activeImage = images[activeIndex] || images[0];
  const thumbFit = contentLabel === "planta" ? "object-contain bg-white" : "object-cover";
  const mainFit = contentLabel === "planta" ? "object-contain bg-white" : "object-cover";

  const showPrevious = useCallback(() => {
    setActiveIndex((index) => (index - 1 + images.length) % images.length);
  }, [images.length]);

  const showNext = useCallback(() => {
    setActiveIndex((index) => (index + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (!isLightboxOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsLightboxOpen(false);
      if (hasMultipleImages && event.key === "ArrowLeft") showPrevious();
      if (hasMultipleImages && event.key === "ArrowRight") showNext();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [hasMultipleImages, isLightboxOpen, showNext, showPrevious]);

  if (!activeImage) return null;

  return (
    <section aria-label={`${contentLabel === "planta" ? t.plans : t.photos}: ${title}`}>
      <div className="property-detail-media relative h-[420px] overflow-hidden rounded-md bg-[var(--navy)]">
        {isPdfUrl(activeImage.url) ? (
          <a href={activeImage.url} target="_blank" rel="noopener noreferrer" className="flex h-full w-full flex-col items-center justify-center gap-3 bg-white text-[var(--navy)]">
            <FileText size={48} aria-hidden="true" />
            <span className="text-sm font-extrabold">{t.openPdf}</span>
          </a>
        ) : (
          // Imagem principal com srcset (o browser escolhe 640 a 1280px) e prioridade alta (é o LCP).
          // eslint-disable-next-line @next/next/no-img-element
          <img className={`h-full w-full ${mainFit}`} src={egoImage(activeImage.url, "Z1024x768")} srcSet={egoSrcSet(activeImage.url)} sizes="(min-width: 1024px) 780px, 100vw" fetchPriority="high" alt={activeImage.alt || title} />
        )}
        {!isPdfUrl(activeImage.url) && (
          <button
            type="button"
            onClick={() => setIsLightboxOpen(true)}
            className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-sm bg-[var(--navy)] px-4 py-2 text-sm font-extrabold text-white shadow-lg transition hover:bg-[var(--blue)] focus:outline-none focus:ring-2 focus:ring-white"
            aria-label={`${t.enlarge} ${label}`}
          >
            <Expand size={17} />{` ${t.view} `}{label}
          </button>
        )}
        {hasMultipleImages && <GalleryNavigation t={t} onPrevious={showPrevious} onNext={showNext} />}
      </div>

      {hasMultipleImages && (
        <div className="mt-3 flex gap-3 overflow-x-auto pb-1" aria-label={`${t.select} ${label}`}>
          {images.map((image, index) => (
            <button
              key={`${image.url}-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`relative h-20 w-28 shrink-0 overflow-hidden rounded-sm border-2 transition focus:outline-none focus:ring-2 focus:ring-[var(--gold)] ${index === activeIndex ? "border-[var(--gold)]" : "border-transparent opacity-65 hover:opacity-100"}`}
              aria-label={`${t.view} ${label} ${index + 1} ${t.of} ${images.length}`}
              aria-pressed={index === activeIndex}
            >
              {isPdfUrl(image.url) ? (
                <span className="grid h-full w-full place-items-center bg-white text-[var(--navy)]"><FileText size={22} aria-hidden="true" /></span>
              ) : (
                // Miniaturas (112x80px): Z320x240 e lazy. Antes eram Z1280x1024 sem lazy, e o React
                // pré-carregava ~50 fotos de 256KB com prioridade alta (LCP 4,8s / 3,2s no PageSpeed).
                // eslint-disable-next-line @next/next/no-img-element
                <img className={`h-full w-full ${thumbFit}`} src={egoImage(image.url, "Z320x240")} width={112} height={80} loading="lazy" decoding="async" alt="" />
              )}
            </button>
          ))}
        </div>
      )}

      {isLightboxOpen && (
        <div className="fixed inset-0 z-[100] grid bg-black/95 p-4" role="dialog" aria-modal="true" aria-label={`${contentLabel === "planta" ? t.planTitle : t.photoTitle} ${activeIndex + 1} ${t.of} ${images.length}: ${title}`}>
          <div className="relative m-auto flex h-full w-full items-center justify-center overflow-hidden">
            {isPdfUrl(activeImage.url) ? (
              <a href={activeImage.url} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-3 text-white"><FileText size={64} aria-hidden="true" /><span className="text-sm font-extrabold">{t.openPdf}</span></a>
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="h-full w-full object-contain" src={activeImage.url} alt={activeImage.alt || title} />
            )}
            <button type="button" onClick={() => setIsLightboxOpen(false)} className="absolute right-0 top-0 grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/30 focus:outline-none focus:ring-2 focus:ring-white" aria-label={t.close}>
              <X size={22} />
            </button>
            {hasMultipleImages && <GalleryNavigation t={t} onPrevious={showPrevious} onNext={showNext} lightbox />}
          </div>
        </div>
      )}
    </section>
  );
}

function GalleryNavigation({ t, onPrevious, onNext, lightbox = false }: { t: GalleryDict; onPrevious: () => void; onNext: () => void; lightbox?: boolean }) {
  const position = lightbox ? "top-1/2 -translate-y-1/2" : "top-1/2 -translate-y-1/2";
  const style = lightbox ? "bg-white/15 text-white hover:bg-white/30" : "bg-white/90 text-[var(--navy)] hover:bg-white";

  return (
    <>
      <button type="button" onClick={onPrevious} className={`absolute left-4 ${position} grid h-11 w-11 place-items-center rounded-full ${style} transition focus:outline-none focus:ring-2 focus:ring-[var(--gold)]`} aria-label={t.previous}>
        <ChevronLeft size={24} />
      </button>
      <button type="button" onClick={onNext} className={`absolute right-4 ${position} grid h-11 w-11 place-items-center rounded-full ${style} transition focus:outline-none focus:ring-2 focus:ring-[var(--gold)]`} aria-label={t.next}>
        <ChevronRight size={24} />
      </button>
    </>
  );
}
