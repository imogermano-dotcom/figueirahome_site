"use client";

import Link from "next/link";
import { Send } from "lucide-react";
import { useState } from "react";
import { trackLead } from "@/lib/track";
import { localizedPath, type SiteLocale } from "@/lib/translation-routing";

const copy = {
  pt: { name:"Nome", phone:"Telefone", type:"Tipo de pedido", options:["Comprar","Vender","Arrendar","Avaliação gratuita","Pedido de visita"], message:"Mensagem", consentBefore:"Li a", privacy:"Política de Privacidade", consentAfter:"e autorizo o tratamento dos meus dados para responder ao meu pedido.", send:"Enviar pedido", success:"Pedido recebido. A equipa entrará em contacto.", error:"Não foi possível enviar. Tente novamente ou contacte por telefone." },
  en: { name:"Name", phone:"Phone", type:"Enquiry type", options:["Buy","Sell","Rent","Free valuation","Request a viewing"], message:"Message", consentBefore:"I have read the", privacy:"Privacy Policy", consentAfter:"and consent to my data being processed to respond to my enquiry.", send:"Send enquiry", success:"Your enquiry has been received. Our team will contact you.", error:"The enquiry could not be sent. Please try again or contact us by phone." },
  fr: { name:"Nom", phone:"Téléphone", type:"Type de demande", options:["Acheter","Vendre","Louer","Estimation gratuite","Demande de visite"], message:"Message", consentBefore:"J’ai lu la", privacy:"politique de confidentialité", consentAfter:"et j’autorise le traitement de mes données pour répondre à ma demande.", send:"Envoyer la demande", success:"Votre demande a été reçue. Notre équipe vous contactera.", error:"L’envoi a échoué. Réessayez ou contactez-nous par téléphone." },
} as const;

export function ContactForm({ source = "form", propertyId, locale = "pt" }: { source?: "form" | "property_detail"; propertyId?: string; locale?: SiteLocale }) {
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("website")) return;
    setState("sending");
    const payload = {
      source,
      property_id: propertyId,
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      phone: String(data.get("phone") || ""),
      request_type: String(data.get("request_type") || "contacto"),
      message: String(data.get("message") || ""),
      privacy_consent: data.get("privacy_consent") === "on"
    };
    try {
      const res = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      setState(res.ok ? "success" : "error");
      if (res.ok) { form.reset(); trackLead(); }
    } catch { setState("error"); }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-md border border-[var(--border)] bg-white p-6 shadow-sm">
      <input className="hidden" name="website" tabIndex={-1} autoComplete="off" />
      <div className="grid gap-4 md:grid-cols-2">
        <label className="field"><span>{copy[locale].name}</span><input name="name" required minLength={2} /></label>
        <label className="field"><span>Email</span><input name="email" type="email" /></label>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="field"><span>{copy[locale].phone}</span><input name="phone" inputMode="tel" /></label>
        <label className="field">
          <span>{copy[locale].type}</span>
          <select name="request_type" required>
            {(["comprar", "vender", "arrendar", "avaliacao", "visita"] as const).map((value, index) => <option key={value} value={value}>{copy[locale].options[index]}</option>)}
          </select>
        </label>
      </div>
      <label className="field"><span>{copy[locale].message}</span><textarea name="message" rows={5} required minLength={8} /></label>
      <label className="privacy-check">
        <input name="privacy_consent" type="checkbox" required />
        <span>{copy[locale].consentBefore} <Link href={localizedPath("/politica-privacidade", "", locale)} target="_blank">{copy[locale].privacy}</Link> {copy[locale].consentAfter}</span>
      </label>
      <button className="btn btn-primary w-fit" disabled={state === "sending"} type="submit"><Send size={18} /> {copy[locale].send}</button>
      {state === "success" && <p className="text-sm font-bold text-[var(--blue)]">{copy[locale].success}</p>}
      {state === "error" && <p className="text-sm font-bold text-red-700">{copy[locale].error}</p>}
    </form>
  );
}
