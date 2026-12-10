"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getStoredConsent, setStoredConsent, type ConsentValue } from "@/lib/consent";
import { localizedPath, type Locale } from "@/lib/i18n";
import type { ChromeDict } from "@/i18n/pt/chrome";

export function CookieConsentBanner({ locale, t }: { locale: Locale; t: ChromeDict["cookies"] }) {
  // Visível por omissão para vir no HTML do servidor: o texto do banner era o elemento LCP
  // (4,4s no telemóvel, PageSpeed 2026-10-08) por só aparecer após a hidratação. Quem já
  // decidiu fica escondido por CSS (data-consent no <html>, posto por script no layout)
  // antes da primeira pintura, sem piscar.
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setVisible(getStoredConsent() === null);
    const reopen = () => {
      document.documentElement.removeAttribute("data-consent");
      setVisible(true);
    };
    window.addEventListener("cookie-consent-reopen", reopen);
    return () => window.removeEventListener("cookie-consent-reopen", reopen);
  }, []);

  if (!visible) return null;

  function decide(value: ConsentValue) {
    setStoredConsent(value);
    setVisible(false);
  }

  return (
    <div className="cookie-banner fixed inset-x-0 bottom-0 z-[90] border-t border-[var(--border)] bg-white p-5 shadow-[0_-8px_24px_rgba(0,0,0,0.12)] sm:p-6">
      <div className="container flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-2xl text-sm text-[var(--muted)]">
          {t.message}{" "}
          <Link href={localizedPath("/politica-cookies", locale)} className="font-bold text-[var(--blue)] underline">{t.policy}</Link>.
        </p>
        <div className="flex shrink-0 gap-3">
          <button type="button" onClick={() => decide("rejected")} className="btn btn-outline-dark">{t.reject}</button>
          <button type="button" onClick={() => decide("accepted")} className="btn btn-primary">{t.accept}</button>
        </div>
      </div>
    </div>
  );
}
