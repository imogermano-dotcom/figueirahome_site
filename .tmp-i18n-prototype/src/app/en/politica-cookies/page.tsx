import type { Metadata } from "next";
import CookiesPage from "../../(pt)/politica-cookies/page";
import { LegalFallbackNotice } from "@/components/legal-fallback-notice";
import { LegalPreview } from "@/components/legal-preview";

export const metadata: Metadata = { title: "Cookie Policy", alternates: { canonical: "/politica-cookies" }, robots: { index: false, follow: true } };
export default function Page() { return <LegalPreview document="cookies" locale="en" fallback={<><LegalFallbackNotice locale="en" /><CookiesPage /></>} />; }
