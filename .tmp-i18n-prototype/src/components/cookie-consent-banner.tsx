"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getStoredConsent, setStoredConsent, type ConsentValue } from "@/lib/consent";
import { localizedPath, type SiteLocale } from "@/lib/translation-routing";

const text = {
  pt: { message: "Utilizamos cookies estritamente necessários ao funcionamento do site e, com o seu consentimento, cookies analíticos e de publicidade (Google Analytics e Meta Pixel) para perceber como o site é utilizado. Pode aceitar ou rejeitar a qualquer momento — saiba mais na", policy: "Política de Cookies", reject: "Rejeitar", accept: "Aceitar" },
  en: { message: "We use cookies that are strictly necessary for the website to work and, with your consent, analytics and advertising cookies (Google Analytics and Meta Pixel) to understand how the website is used. You can accept or reject them at any time. Learn more in our", policy: "Cookie Policy", reject: "Reject", accept: "Accept" },
  fr: { message: "Nous utilisons des cookies strictement nécessaires au fonctionnement du site et, avec votre consentement, des cookies d’analyse et de publicité (Google Analytics et Meta Pixel) pour comprendre son utilisation. Vous pouvez les accepter ou les refuser à tout moment. Pour en savoir plus, consultez notre", policy: "politique de cookies", reject: "Refuser", accept: "Accepter" },
} as const;

export function CookieConsentBanner({ locale = "pt" }: { locale?: SiteLocale }) {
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
    document.documentElement.setAttribute("data-consent", "1");
    setVisible(false);
  }

  return (
    <div className="cookie-banner fixed inset-x-0 bottom-0 z-[90] border-t border-[var(--border)] bg-white p-5 shadow-[0_-8px_24px_rgba(0,0,0,0.12)] sm:p-6">
      <div className="container flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-2xl text-sm text-[var(--muted)]">
          {text[locale].message}{" "}
          <Link href={localizedPath("/politica-cookies", "", locale)} className="font-bold text-[var(--blue)] underline">{text[locale].policy}</Link>.
        </p>
        <div className="flex shrink-0 gap-3">
          <button type="button" onClick={() => decide("rejected")} className="btn btn-outline-dark">{text[locale].reject}</button>
          <button type="button" onClick={() => decide("accepted")} className="btn btn-primary">{text[locale].accept}</button>
        </div>
      </div>
    </div>
  );
}
