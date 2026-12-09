import { ContactForm } from "@/components/contact-form";
import { VideoFooter } from "@/components/video-footer";
import { fixedPhone, mobilePhone } from "@/lib/contact-details";

const copy = {
  en: { title: "Contact", description: "Send your enquiry to the Figueira Home team. For a free valuation, include the location and a brief description of the property.", address: "Address", phone: "Phone", mobile: "Mobile", fixedCost: "(cost of a call to the Portuguese landline network)", mobileCost: "(cost of a call to the Portuguese mobile network)" },
  fr: { title: "Contact", description: "Envoyez votre demande à l’équipe Figueira Home. Pour une estimation gratuite, indiquez l’emplacement et une brève description du bien.", address: "Adresse", phone: "Téléphone", mobile: "Mobile", fixedCost: "(coût d’un appel vers le réseau fixe portugais)", mobileCost: "(coût d’un appel vers le réseau mobile portugais)" },
} as const;

export function LocalizedContact({ locale }: { locale: "en" | "fr" }) {
  const t = copy[locale];
  return <><main className="bg-[var(--offwhite)] pt-28"><section className="container grid gap-10 pb-16 lg:grid-cols-[1fr_1.1fr]"><div><h1 className="section-title">{t.title}</h1><p className="mt-4 leading-8 text-[var(--muted)]">{t.description}</p><div className="mt-8 grid gap-3 text-[var(--text)]"><p><strong>{t.address}:</strong> Av. do Brasil, 48, 3080-323 Buarcos, Figueira da Foz</p><p><strong>{t.phone}:</strong> {fixedPhone} <span className="text-sm text-[var(--muted)]">{t.fixedCost}</span></p><p><strong>{t.mobile}:</strong> {mobilePhone} <span className="text-sm text-[var(--muted)]">{t.mobileCost}</span></p><p><strong>Email:</strong> geral@figueirahome.pt</p><p><strong>AMI:</strong> 7968</p></div></div><ContactForm locale={locale} /></section></main><VideoFooter /></>;
}
