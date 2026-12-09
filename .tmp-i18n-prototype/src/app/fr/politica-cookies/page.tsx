import type { Metadata } from "next";
import CookiesPage from "../../(pt)/politica-cookies/page";
import { LegalFallbackNotice } from "@/components/legal-fallback-notice";
import { LegalPreview } from "@/components/legal-preview";

export const metadata: Metadata = { title: "Politique relative aux cookies", alternates: { canonical: "/politica-cookies" }, robots: { index: false, follow: true } };
export default function Page() { return <LegalPreview document="cookies" locale="fr" fallback={<><LegalFallbackNotice locale="fr" /><CookiesPage /></>} />; }
