"use client";

import Link from "next/link";
import { Send } from "lucide-react";
import { useState } from "react";
import { useChrome } from "@/components/site-chrome";
import { trackLead } from "@/lib/track";
import { localizedPath } from "@/lib/i18n";

export function ContactForm({ source = "form", propertyId }: { source?: "form" | "property_detail"; propertyId?: string }) {
  const { locale, t: { contact: { form: t } } } = useChrome();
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
    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    setState(res.ok ? "success" : "error");
    if (res.ok) { form.reset(); trackLead(); }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-md border border-[var(--border)] bg-white p-6 shadow-sm">
      <input className="hidden" name="website" tabIndex={-1} autoComplete="off" />
      <div className="grid gap-4 md:grid-cols-2">
        <label className="field"><span>{t.name}</span><input name="name" required minLength={2} /></label>
        <label className="field"><span>Email</span><input name="email" type="email" /></label>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="field"><span>{t.phone}</span><input name="phone" inputMode="tel" /></label>
        <label className="field">
          <span>{t.type}</span>
          <select name="request_type" required>
            {(["comprar", "vender", "arrendar", "avaliacao", "visita"] as const).map((value, i) => <option key={value} value={value}>{t.options[i]}</option>)}
          </select>
        </label>
      </div>
      <label className="field"><span>{t.message}</span><textarea name="message" rows={5} required minLength={8} /></label>
      <label className="privacy-check">
        <input name="privacy_consent" type="checkbox" required />
        <span>{t.consentBefore} <Link href={localizedPath("/politica-privacidade", locale)} target="_blank">{t.privacy}</Link> {t.consentAfter}</span>
      </label>
      <button className="btn btn-primary w-fit" disabled={state === "sending"} type="submit"><Send size={18} /> {t.send}</button>
      {state === "success" && <p className="text-sm font-bold text-[var(--blue)]">{t.success}</p>}
      {state === "error" && <p className="text-sm font-bold text-red-700">{t.error}</p>}
    </form>
  );
}
