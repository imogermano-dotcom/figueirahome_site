import Script from "next/script";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "@/app/globals.css";
import { SiteChrome } from "@/components/site-chrome";
import { AnalyticsScripts } from "@/components/analytics-scripts";
import { CookieConsentBanner } from "@/components/cookie-consent-banner";
import { COOKIE_CONSENT_KEY } from "@/lib/consent";
import { htmlLang, type Locale } from "@/lib/i18n";
import type { ChromeDict } from "@/i18n/pt/chrome";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap"
});

const displaySerif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap"
});

const schema = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: "Figueira Home",
  url: "https://figueirahome.pt",
  telephone: "+351233408130",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. do Brasil, 48",
    addressLocality: "Buarcos",
    postalCode: "3080-323",
    addressCountry: "PT"
  },
  openingHours: "Mo-Fr 09:00-18:00"
};

// Documento comum aos root layouts (pt e [lang]) e ao global-not-found.
export function RootDocument({ locale, t, children }: { locale: Locale; t: ChromeDict; children: React.ReactNode }) {
  return (
    <html lang={htmlLang[locale]} className={`${dmSans.variable} ${displaySerif.variable}`} suppressHydrationWarning>
      <body>
        <SiteChrome locale={locale} t={t}>{children}</SiteChrome>
        <Script src="/widget.js" strategy="afterInteractive" />
        <script dangerouslySetInnerHTML={{ __html: `try{var c=localStorage.getItem(${JSON.stringify(COOKIE_CONSENT_KEY)});if(c==="accepted"||c==="rejected")document.documentElement.setAttribute("data-consent","1")}catch(e){}` }} />
        <CookieConsentBanner locale={locale} t={t.cookies} />
        <AnalyticsScripts />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </body>
    </html>
  );
}
