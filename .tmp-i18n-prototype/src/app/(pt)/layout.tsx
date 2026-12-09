import type { Metadata } from "next";
import "../globals.css";
import { RootDocument } from "@/components/root-document";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://figueirahome.pt"),
  title: { default: "Figueira Home - Imobiliária na Figueira da Foz", template: "%s | Figueira Home" },
  description: "Imobiliária licenciada AMI 7968 em Figueira da Foz. Compra, venda, arrendamento e avaliação gratuita com equipa local desde 2009.",
  openGraph: { title: "Figueira Home - Imobiliária na Figueira da Foz", description: "Compre, venda ou arrende o seu imóvel com uma equipa local especializada.", locale: "pt_PT", type: "website", images: ["/og-image.jpg"] }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument lang="pt-PT">{children}</RootDocument>;
}
