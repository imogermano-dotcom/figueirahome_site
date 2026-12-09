import type { Metadata } from "next";
import { LocalizedContact } from "@/components/localized-contact";
export const metadata: Metadata = { title: "Contact", description: "Contactez Figueira Home pour acheter, vendre, louer ou demander une estimation gratuite.", alternates: { canonical: "/contacto" }, robots: { index: false, follow: true } };
export default function ContactPage() { return <LocalizedContact locale="fr" />; }
