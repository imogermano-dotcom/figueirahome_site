import "../globals.css";
import { RootDocument } from "@/components/root-document";
import type { Metadata } from "next";
export const metadata: Metadata = { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://figueirahome.pt"), title: { default: "Figueira Home", template: "%s | Figueira Home" }, openGraph: { locale: "fr_FR", type: "website" } };
export default function FrenchLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="fr-FR">{children}</RootDocument>;
}
