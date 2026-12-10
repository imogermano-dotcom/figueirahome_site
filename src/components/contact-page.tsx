import { ContactForm } from "@/components/contact-form";
import { VideoFooter } from "@/components/video-footer";
import { loadChrome } from "@/i18n/load";
import { fixedPhone, mobilePhone } from "@/lib/contact-details";
import type { Locale } from "@/lib/i18n";

// Página de contacto nos 3 idiomas (app/(pt)/contacto, app/en/contacto, app/fr/contacto).
export async function ContactPage({ locale }: { locale: Locale }) {
  const { contact: t, footer } = await loadChrome(locale);
  return (
    <>
      <main className="bg-[var(--offwhite)] pt-28">
        <section className="container grid gap-10 pb-16 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h1 className="section-title">{t.title}</h1>
            <p className="mt-4 leading-8 text-[var(--muted)]">{t.intro}</p>
            <div className="mt-8 grid gap-3 text-[var(--text)]">
              <p><strong>{t.address}:</strong> Av. do Brasil, 48, 3080-323 Buarcos, Figueira da Foz</p>
              <p><strong>{t.phone}:</strong> {fixedPhone} <span className="text-sm text-[var(--muted)]">{footer.fixedCost}</span></p>
              <p><strong>{t.mobile}:</strong> {mobilePhone} <span className="text-sm text-[var(--muted)]">{footer.mobileCost}</span></p>
              <p><strong>Email:</strong> geral@figueirahome.pt</p>
              <p><strong>AMI:</strong> 7968</p>
            </div>
          </div>
          <ContactForm />
        </section>
      </main>
      <VideoFooter />
    </>
  );
}

export async function contactMetadata(locale: Locale) {
  const { contact } = await loadChrome(locale);
  return { title: contact.metaTitle, description: contact.metaDescription, alternates: { canonical: locale === "pt" ? "/contacto" : `/${locale}/contacto` } };
}
