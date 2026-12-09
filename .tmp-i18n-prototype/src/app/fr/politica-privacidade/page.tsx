import type { Metadata } from "next";
import PrivacyPage from "../../(pt)/politica-privacidade/page";
import { LegalFallbackNotice } from "@/components/legal-fallback-notice";
import { LegalPreview } from "@/components/legal-preview";

export const metadata: Metadata = { title: "Politique de confidentialité", alternates: { canonical: "/politica-privacidade" }, robots: { index: false, follow: true } };
export default function Page() { return <LegalPreview document="privacy" locale="fr" fallback={<><LegalFallbackNotice locale="fr" /><PrivacyPage /></>} />; }
