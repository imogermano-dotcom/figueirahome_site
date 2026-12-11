"use client";

import Image from "next/image";
import { useState } from "react";
import { X } from "lucide-react";
import type { RecruitmentDict } from "@/i18n/pt/recruitment";

const TRAINERS = [
  { name: "Cláudio & Rafael (P&A Legal)", photo: "/formadores/rafael-parreira.webp", photo2: "/formadores/claudio-alfaiate.webp", initials: "PA" },
  { name: "Pinheirinho", photo: "/formadores/pinheirinho.webp", initials: "PI" },
  { name: "Vítor Neves", photo: "/formadores/vitor-neves.webp", initials: "VN" },
  { name: "Pedro Caramez", photo: "/formadores/pedro-caramez.webp", initials: "PC" },
  { name: "Kelwin Fernandes", photo: "/formadores/kelwin.webp", initials: "KF" },
  { name: "Carlos Tavares", photo: "/formadores/carlos-tavares.webp", initials: "CT" },
  { name: "Marina Ferreira", photo: "/formadores/marina-ferreira.webp", initials: "MF" },
  { name: "Susana Gomes", photo: "/formadores/susana-gomes.webp", initials: "SG" }
] as const;

export function Trainers({ t: copy }: { t: RecruitmentDict["trainers"] }) {
  const [active, setActive] = useState<number | null>(null);
  const trainer = active !== null ? TRAINERS[active] : null;

  return (
    <section className="bg-[var(--r-secondary)] py-20 lg:py-28">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-wider text-[var(--r-accent-fg)]">{copy.eyebrow}</span>
          <h2 className="mt-3 text-3xl font-extrabold text-[var(--r-primary)] sm:text-4xl lg:text-5xl">{copy.title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-[var(--r-muted-fg)]">{copy.intro}</p>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {TRAINERS.map((t, index) => (
            <button key={t.name} type="button" onClick={() => setActive(index)} className="group rounded-2xl bg-[var(--r-card)] p-5 text-center shadow-[var(--r-shadow-card)] transition hover:-translate-y-1 hover:shadow-[var(--r-shadow-elegant)]">
              <div className="relative mx-auto h-20 w-20 overflow-hidden rounded-full bg-[var(--r-secondary)]">
                <Image src={t.photo} alt={t.name} fill sizes="80px" className="object-cover" />
              </div>
              <p className="mt-3 text-sm font-extrabold text-[var(--r-primary)] group-hover:text-[var(--r-accent-fg)]">{t.name}</p>
              <p className="mt-1 text-xs text-[var(--r-muted-fg)]">{copy.items[index][0]}</p>
            </button>
          ))}
        </div>
        <p className="mt-8 text-center text-xs font-semibold text-[var(--r-muted-fg)]">{copy.hint}</p>
      </div>

      {trainer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={() => setActive(null)}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <div className="relative z-10 w-full max-w-md rounded-2xl bg-[var(--r-card)] p-8 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => setActive(null)} aria-label={copy.close} className="absolute right-5 top-5 text-[var(--r-muted-fg)]"><X size={20} /></button>
            <div className="flex justify-center gap-2">
              <div className="relative h-20 w-20 overflow-hidden rounded-full bg-[var(--r-secondary)]"><Image src={trainer.photo} alt={trainer.name} fill sizes="80px" className="object-cover" /></div>
              {"photo2" in trainer && trainer.photo2 && <div className="relative h-20 w-20 overflow-hidden rounded-full bg-[var(--r-secondary)]"><Image src={trainer.photo2} alt={trainer.name} fill sizes="80px" className="object-cover" /></div>}
            </div>
            <h3 className="mt-5 text-center text-xl font-extrabold text-[var(--r-primary)]">{trainer.name}</h3>
            <p className="mt-1 text-center text-sm font-bold text-[var(--r-accent-fg)]">{copy.items[active!][0]}</p>
            <p className="mt-4 text-sm leading-relaxed text-[var(--r-muted-fg)]">{copy.items[active!][1]}</p>
          </div>
        </div>
      )}
    </section>
  );
}
