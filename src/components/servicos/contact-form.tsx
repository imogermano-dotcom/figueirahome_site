"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { trackLead } from "@/lib/track";
import { localizedPath, type Locale } from "@/lib/i18n";

// Textos por idioma (en/fr: RASCUNHO por rever). A política de privacidade só existe em pt.
const copy = {
  pt: { sent: "Pedido enviado", thanks: "Obrigado pelo seu contacto. Um consultor da Figueira Home entrará em contacto consigo nas próximas 24 horas úteis.", name: "Nome", namePlaceholder: "O seu nome completo", nameError: "Por favor, indique o seu nome.", phone: "Telefone", phoneError: "Indique um número de telefone válido.", emailError: "Indique um endereço de email válido.", property: "Tipo de Imóvel", propertyPlaceholder: "ex: T3 na Figueira da Foz", message: "Mensagem", messagePlaceholder: "Fale-nos do seu imóvel: tipologia, localização e o prazo em que gostaria de vender.", consent: "Autorizo o tratamento dos meus dados para efeitos de contacto pela Figueira Home, nos termos da", privacy: "Política de Privacidade", consentError: "Confirme que autoriza o tratamento dos seus dados.", sending: "A enviar...", submit: "Quero saber mais", error: "Não foi possível enviar o pedido. Tente novamente ou fale connosco diretamente:" },
  en: { sent: "Enquiry sent", thanks: "Thank you for getting in touch. A Figueira Home consultant will contact you within the next 24 working hours.", name: "Name", namePlaceholder: "Your full name", nameError: "Please enter your name.", phone: "Phone", phoneError: "Please enter a valid phone number.", emailError: "Please enter a valid email address.", property: "Property type", propertyPlaceholder: "e.g. 3-bedroom flat in Figueira da Foz", message: "Message", messagePlaceholder: "Tell us about your property: type, location and when you would like to sell.", consent: "I consent to Figueira Home processing my data in order to contact me, in accordance with the", privacy: "Privacy Policy", consentError: "Please confirm that you consent to your data being processed.", sending: "Sending...", submit: "I'd like to know more", error: "Your enquiry could not be sent. Please try again or contact us directly:" },
  fr: { sent: "Demande envoyée", thanks: "Merci de nous avoir contactés. Un conseiller Figueira Home vous contactera dans les 24 heures ouvrées.", name: "Nom", namePlaceholder: "Votre nom complet", nameError: "Veuillez indiquer votre nom.", phone: "Téléphone", phoneError: "Veuillez indiquer un numéro de téléphone valide.", emailError: "Veuillez indiquer une adresse e-mail valide.", property: "Type de bien", propertyPlaceholder: "ex. : appartement T3 à Figueira da Foz", message: "Message", messagePlaceholder: "Parlez-nous de votre bien : type, localisation et délai souhaité pour la vente.", consent: "J’autorise Figueira Home à traiter mes données afin de me contacter, conformément à la", privacy: "politique de confidentialité", consentError: "Veuillez confirmer que vous autorisez le traitement de vos données.", sending: "Envoi en cours...", submit: "Je souhaite en savoir plus", error: "Votre demande n’a pas pu être envoyée. Réessayez ou contactez-nous directement :" }
};

type State = "idle" | "sending" | "success" | "error";

function validEmail(v: string) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }
function validPhone(v: string) { return v.replace(/[^0-9]/g, "").length >= 9; }

export function ServicosContactForm({ locale = "pt" }: { locale?: Locale }) {
  const t = copy[locale];
  const [state, setState] = useState<State>("idle");
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("nome") || "").trim();
    const phone = String(form.get("telefone") || "").trim();
    const email = String(form.get("email") || "").trim();
    const tipo = String(form.get("tipo") || "").trim();
    const mensagem = String(form.get("mensagem") || "").trim();
    const website = String(form.get("website") || "");
    const privacyConsent = form.get("rgpd") === "on";

    const nextErrors = { nome: name.length < 2, telefone: !validPhone(phone), email: !validEmail(email), rgpd: !privacyConsent };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    if (website) { setState("success"); return; }

    let message = [tipo && `Tipo de imóvel: ${tipo}`, mensagem].filter(Boolean).join("\n\n");
    if (message.length < 8) message = "Pedido de contacto através da página de Serviços — quer saber quanto vale o seu imóvel.";

    setState("sending");
    const response = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({
      source: "form", name, email, phone, message, request_type: "servicos", privacy_consent: privacyConsent
    }) });
    setState(response.ok ? "success" : "error");
    if (response.ok) trackLead();
  }

  if (state === "success") {
    return (
      <div className="form__ok is-visible" role="status" aria-live="polite">
        <CheckCircle2 size={44} style={{ color: "var(--gold)", margin: "0 auto 16px" }} />
        <h3>{t.sent}</h3>
        <p>{t.thanks}</p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="form__row form__row--2">
        <div className={`field${errors.nome ? " has-error" : ""}`}>
          <label htmlFor="nome">{`${t.name} `}<span className="req">*</span></label>
          <input type="text" id="nome" name="nome" placeholder={t.namePlaceholder} autoComplete="name" required onChange={() => setErrors((e) => ({ ...e, nome: false }))} />
          <span className="field__err">{t.nameError}</span>
        </div>
        <div className={`field${errors.telefone ? " has-error" : ""}`}>
          <label htmlFor="telefone">{`${t.phone} `}<span className="req">*</span></label>
          <input type="tel" id="telefone" name="telefone" placeholder="+351 900 000 000" autoComplete="tel" required onChange={() => setErrors((e) => ({ ...e, telefone: false }))} />
          <span className="field__err">{t.phoneError}</span>
        </div>
      </div>

      <div className={`field${errors.email ? " has-error" : ""}`}>
        <label htmlFor="email">Email <span className="req">*</span></label>
        <input type="email" id="email" name="email" placeholder="o.seu@email.pt" autoComplete="email" required onChange={() => setErrors((e) => ({ ...e, email: false }))} />
        <span className="field__err">{t.emailError}</span>
      </div>

      <div className="field">
        <label htmlFor="tipo">{t.property}</label>
        <input type="text" id="tipo" name="tipo" placeholder={t.propertyPlaceholder} />
      </div>

      <div className="field">
        <label htmlFor="mensagem">{t.message}</label>
        <textarea id="mensagem" name="mensagem" placeholder={t.messagePlaceholder} />
      </div>

      <label className="form__consent" htmlFor="rgpd">
        <input type="checkbox" id="rgpd" name="rgpd" required aria-invalid={!!errors.rgpd} aria-describedby={errors.rgpd ? "rgpd-error" : undefined} onChange={() => setErrors((e) => ({ ...e, rgpd: false }))} />
        <span>{`${t.consent} `}<a href={localizedPath("/politica-privacidade", locale)} target="_blank" rel="noopener">{t.privacy}</a>.</span>
      </label>
      {errors.rgpd && <p id="rgpd-error" role="alert">{t.consentError}</p>}

      <div className="form__hp" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <button type="submit" className="btn btn--gold btn--block" disabled={state === "sending"}>{state === "sending" ? t.sending : t.submit}</button>
      {state === "error" && (
        <p className="form__err is-visible" role="alert">{`${t.error} `}<a href="tel:+351233408130">233 408 130</a> · <a href="https://wa.me/351913702002" target="_blank" rel="noopener">WhatsApp 913 702 002</a>.</p>
      )}
    </form>
  );
}
