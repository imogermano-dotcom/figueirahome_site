// Generated simulator preview; drafts require review.
"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, ArrowRight, UsersRound } from "lucide-react";
import { calcAno1, calc3anos, estimatedHoursPerWeek, fmt, fmtE, HOURS_GREEN_MAX, HOURS_YELLOW_MAX, INCOME_DEFAULT, INCOME_MAX, INCOME_MIN, INCOME_STEP } from "@/lib/recruitment-sim";

export function IncomeSimulator() {
  const [income, setIncome] = useState(INCOME_DEFAULT);
  const result = useMemo(() => calcAno1(income), [income]);
  const projection = useMemo(() => calc3anos(income), [income]);
  const hours = estimatedHoursPerWeek(result);
  const hoursLevel = hours <= HOURS_GREEN_MAX ? "green" : hours <= HOURS_YELLOW_MAX ? "yellow" : "red";
  const hoursColor = hoursLevel === "green" ? "text-emerald-600 bg-emerald-50 border-emerald-200" : hoursLevel === "yellow" ? "text-amber-600 bg-amber-50 border-amber-200" : "text-red-600 bg-red-50 border-red-200";
  const hoursNote = hoursLevel === "green" ? "Un rythme durable à long terme." : hoursLevel === "yellow" ? "Un rythme exigeant, mais encore gérable avec une bonne organisation." : "Cet objectif exige un engagement intense. Il est réalisable, mais demande une concentration totale et une bonne gestion du temps.";

  return (
    <section id="simulador" className="bg-[var(--r-bg)] py-20 lg:py-28">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-wider text-[var(--r-accent-fg)]"><span lang="fr">{"Témoignage + simulateur"}</span></span>
          <h2 className="mt-3 text-3xl font-extrabold text-[var(--r-primary)] sm:text-4xl lg:text-5xl"><span lang="fr">{"Vois ce qui est possible — et simule ton propre revenu."}</span></h2>
          <p className="mx-auto mt-4 max-w-xl text-[var(--r-muted-fg)]"><span lang="fr">{"Écoute ceux qui sont déjà sur le terrain et utilise le calculateur basé sur des données réelles de FigueiraHome pour comprendre l'effort nécessaire pour atteindre ton objectif."}</span></p>
        </div>

        <blockquote className="mx-auto mt-10 max-w-2xl rounded-2xl bg-[var(--r-primary)] p-8 text-center text-[var(--r-primary-fg)] shadow-[var(--r-shadow-elegant)]">
          <p className="text-lg italic leading-relaxed"><span lang="fr">{"« J'ai commencé sans expérience. Aujourd'hui, j'ai une méthode, des outils et une équipe qui me pousse à grandir. »"}</span></p>
          <cite className="mt-4 block text-sm font-bold not-italic text-[var(--r-accent)]"><span lang="fr">{"— Consultant(e) FigueiraHome"}</span></cite>
        </blockquote>

        <div className="mx-auto mt-14 max-w-4xl rounded-2xl bg-[var(--r-card)] p-8 shadow-[var(--r-shadow-elegant)] sm:p-10">
          <p className="text-center text-sm font-bold uppercase tracking-wider text-[var(--r-muted-fg)]"><span lang="fr">{"Revenu net souhaité"}</span></p>
          <p className="mt-2 text-center text-3xl font-extrabold text-[var(--r-primary)]">{fmtE(income)}<span className="text-base font-semibold text-[var(--r-muted-fg)]"><span lang="fr">{"/an"}</span></span></p>
          <p className="text-center text-sm text-[var(--r-muted-fg)]">≈ {fmtE(income / 12)}<span lang="fr">{"/mois"}</span></p>
          <input type="range" min={INCOME_MIN} max={INCOME_MAX} step={INCOME_STEP} value={income} onChange={(e) => setIncome(Number(e.target.value))} className="mt-5 w-full" lang="fr" aria-label="Revenu net annuel souhaité" />
          <div className="flex justify-between text-xs font-semibold text-[var(--r-muted-fg)]"><span>{fmtE(INCOME_MIN)}</span><span>{fmtE(INCOME_MAX)}</span></div>

          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--r-muted-fg)]"><span lang="fr">{"Captation — vendeurs"}</span></p>
              <div className="mt-3 grid gap-3">
                <Stat label="Appels de prospection / jour" value={fmt(result.contacts_day, 0)} highlight />
                <Stat label="CMI (mandats) / mois" value={fmt(result.cmi_wins_mo, 1)} />
              </div>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--r-muted-fg)]"><span lang="fr">{"Vente — acquéreurs"}</span></p>
              <div className="mt-3 grid gap-3">
                <Stat label="Prospects / mois" value={fmt(result.leads_mo, 0)} />
                <Stat label="Visites / mois" value={fmt(result.visitas_mo, 0)} />
                <Stat label="Offres / mois" value={fmt(result.propostas_mo, 1)} />
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <Stat label="Transactions / an" value={fmt(result.deals_yr, 0)} />
            <Stat label="Revenu net / an" value={fmtE(result.net_yr)} />
          </div>

          <div className={`mt-6 rounded-xl border p-4 text-sm ${hoursColor}`}>
            <div className="flex items-start gap-3">
              <AlertTriangle size={18} className="mt-0.5 shrink-0" />
              <div><strong><span lang="fr">{"Attention au rythme :"}</span></strong> ~{hours}<span lang="fr">{"h/semaine"}</span>. <span lang="fr">{hoursNote}</span></div>
            </div>
            {hoursLevel === "red" && (
              <div className="mt-3 flex items-start gap-2.5 rounded-lg border border-red-200 bg-white/70 p-3">
                <UsersRound size={17} className="mt-0.5 shrink-0" />
                <p><strong><span lang="fr">{"Envisage de constituer une équipe."}</span></strong><span lang="fr">{" Répartir le travail de prospection et de suivi entre consultants est le moyen le plus efficace de faire croître ton revenu sans sacrifier ta qualité de vie."}</span></p>
              </div>
            )}
          </div>

          <div className="mt-10 overflow-x-auto">
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[var(--r-muted-fg)]"><span lang="fr">{"Projection sur 3 ans · même effort"}</span></p>
            <table className="w-full min-w-[420px] border-collapse text-left text-sm">
              <thead><tr className="border-b border-[var(--r-border)] text-xs font-bold uppercase tracking-wider text-[var(--r-muted-fg)]"><th className="py-2"><span lang="fr">{"Année"}</span></th><th className="py-2"><span lang="fr">{"Net"}</span></th><th className="py-2">×</th></tr></thead>
              <tbody>
                {projection.map((row) => (
                  <tr key={row.ano} className="border-b border-[var(--r-border)]">
                    <td className="py-2.5 font-bold text-[var(--r-primary)]">{row.ano}</td>
                    <td className="py-2.5 font-semibold">{fmtE(row.net_yr)}</td>
                    <td className="py-2.5 font-semibold text-[var(--r-accent-fg)]">×{fmt(row.mult, 1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-3 text-xs text-[var(--r-muted-fg)]"><span lang="fr">{"Valeurs estimées sur la base des ratios internes FigueiraHome · 2025. Elles ne constituent pas une garantie de résultats."}</span></p>
          </div>

          <div className="mt-8 text-center">
            <a href="#formulario" className="inline-flex items-center gap-2 rounded-full bg-[var(--r-gradient-gold)] px-7 py-3.5 text-sm font-bold text-[var(--r-accent-fg)] shadow-[var(--r-shadow-gold)] transition hover:opacity-90" style={{ background: "var(--r-gradient-gold)" }}><span lang="fr">{"Cette opportunité m’intéresse"}</span> <ArrowRight size={16} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className={`rounded-xl border p-4 ${highlight ? "border-[var(--r-accent)] bg-[var(--r-accent)]/10" : "border-[var(--r-border)] bg-[var(--r-secondary)]"}`}>
      <p lang="fr" className="text-xs font-semibold text-[var(--r-muted-fg)]">{label}</p>
      <p className="mt-1 text-xl font-extrabold text-[var(--r-primary)]">{value}</p>
    </div>
  );
}
