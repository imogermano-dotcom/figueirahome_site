import type { Metadata } from "next";
import { AboutPageContent } from "@/components/about-page-content";

export const metadata: Metadata = {
  title: "Quem Somos",
  description: "Conhe\u00e7a a Figueira Home, imobili\u00e1ria local na Figueira da Foz, licenciada com AMI 7968.",
  alternates: { canonical: "/quem-somos" }
};

export default function AboutPage() { return <AboutPageContent />; }
