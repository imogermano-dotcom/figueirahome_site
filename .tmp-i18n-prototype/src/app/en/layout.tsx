import "../globals.css";
import { RootDocument } from "@/components/root-document";
import type { Metadata } from "next";
export const metadata: Metadata = { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://figueirahome.pt"), title: { default: "Figueira Home", template: "%s | Figueira Home" }, openGraph: { locale: "en_GB", type: "website" } };
export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="en-GB">{children}</RootDocument>;
}
