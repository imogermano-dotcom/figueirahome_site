import type { Metadata } from "next";
import { LocalizedContact } from "@/components/localized-contact";
export const metadata: Metadata = { title: "Contact", description: "Contact Figueira Home to buy, sell, rent or request a free valuation.", alternates: { canonical: "/contacto" }, robots: { index: false, follow: true } };
export default function ContactPage() { return <LocalizedContact locale="en" />; }
