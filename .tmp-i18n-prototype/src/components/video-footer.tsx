"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone, Smartphone } from "lucide-react";
import { fixedPhone, mobilePhone, phoneCallCost } from "@/lib/contact-details";
import { CookiePreferencesLink } from "@/components/cookie-preferences-link";
import { usePathname } from "next/navigation";
import { localeFromPath, localizedPath, type SiteLocale } from "@/lib/translation-routing";

const translations = {
  pt: { property: ["Apartamentos", "Moradias", "Terrenos", "Comercial", "Empreendimentos", "Arrendar"], company: ["Quem Somos", "A Nossa Equipa", "Testemunhos", "Blog", "Recrutamento", "Vender o Meu Imóvel"], opportunity: ["Questionário de perfil", "Como funciona", "Candidatar-me", "Privacidade no recrutamento"], opportunityTitle: "A oportunidade", companyTitle: "A Empresa", propertyTitle: "Imóveis", contact: "Contacto", license: "Licença AMI 7968", intro: "A sua imobiliária de referência na Figueira da Foz. Ondaveloz - Mediação Imobiliária Lda, desde 2009.", heading: "Quer vender o seu imóvel ao melhor preço?", description: "Fazemos uma avaliação gratuita e sem compromisso. A nossa equipa coloca o seu imóvel à frente de compradores ativos na região.", recruitHeading: "Pronto para perceber se este caminho é para si?", recruitDescription: "Comece pelo questionário de perfil. A candidatura demora poucos minutos e a nossa equipa analisa cada passo com atenção.", cta: "Pedir Avaliação Gratuita", team: "Falar com a Equipa", apply: "Começar candidatura", process: "Ver o processo", privacy: "Política de Privacidade", cookies: "Política de Cookies", complaints: "Livro de Reclamações", newWindow: "abre numa nova janela", fixedCost: "(custo de uma chamada para a rede fixa nacional)", mobileCost: "(custo de uma chamada para a rede móvel nacional)" },
  en: { property: ["Apartments", "Houses", "Land", "Commercial", "Developments", "Rent"], company: ["About Us", "Our Team", "Testimonials", "Blog", "Careers", "Sell My Property"], opportunity: ["Profile questionnaire", "How it works", "Apply", "Recruitment privacy"], opportunityTitle: "The opportunity", companyTitle: "The Company", propertyTitle: "Properties", contact: "Contact", license: "AMI licence 7968", intro: "Your local estate agent in Figueira da Foz. Ondaveloz - Mediação Imobiliária Lda, since 2009.", heading: "Would you like to sell your property at the best price?", description: "We offer a free valuation with no obligation. Our team puts your property in front of active buyers in the region.", recruitHeading: "Ready to find out whether this path is right for you?", recruitDescription: "Start with the profile questionnaire. The application takes a few minutes and our team reviews each step carefully.", cta: "Request a Free Valuation", team: "Talk to the Team", apply: "Start your application", process: "See the process", privacy: "Privacy Policy", cookies: "Cookie Policy", complaints: "Complaints Book", newWindow: "opens in a new window", fixedCost: "(cost of a call to the Portuguese landline network)", mobileCost: "(cost of a call to the Portuguese mobile network)" },
  fr: { property: ["Appartements", "Maisons", "Terrains", "Locaux commerciaux", "Programmes immobiliers", "Louer"], company: ["Qui sommes-nous", "Notre équipe", "Témoignages", "Blog", "Recrutement", "Vendre mon bien"], opportunity: ["Questionnaire de profil", "Comment ça marche", "Postuler", "Confidentialité du recrutement"], opportunityTitle: "L’opportunité", companyTitle: "L’entreprise", propertyTitle: "Biens", contact: "Contact", license: "Licence AMI 7968", intro: "Votre agence immobilière de référence à Figueira da Foz. Ondaveloz - Mediação Imobiliária Lda, depuis 2009.", heading: "Vous souhaitez vendre votre bien au meilleur prix ?", description: "Nous réalisons une estimation gratuite et sans engagement. Notre équipe présente votre bien aux acheteurs actifs dans la région.", recruitHeading: "Prêt à découvrir si cette voie vous convient ?", recruitDescription: "Commencez par le questionnaire de profil. La candidature prend quelques minutes et notre équipe examine chaque étape avec attention.", cta: "Demander une estimation gratuite", team: "Parler à l’équipe", apply: "Commencer ma candidature", process: "Voir le processus", privacy: "Politique de confidentialité", cookies: "Politique de cookies", complaints: "Livre des réclamations", newWindow: "ouvre une nouvelle fenêtre", fixedCost: "(coût d’un appel vers le réseau fixe portugais)", mobileCost: "(coût d’un appel vers le réseau mobile portugais)" },
} as const;

function localeHref(href: string, locale: SiteLocale) {
  const target = new URL(href, "https://local.invalid");
  return `${localizedPath(target.pathname, target.search, locale)}${target.hash}`;
}

// Página de recrutamento é muito comprida (~23000px); com `scroll-behavior:
// smooth` global (globals.css), o salto do footer até ao topo falha em
// silêncio no Chrome. Scroll instantâneo aqui contorna isso.
function jumpToAnchor(event: React.MouseEvent<HTMLAnchorElement>, href: string) {
  const [path, hash] = href.split("#");
  if (!hash || (path && path !== window.location.pathname)) return;
  const target = document.getElementById(hash);
  if (!target) return;
  event.preventDefault();
  target.scrollIntoView({ behavior: "auto", block: "start" });
  window.history.pushState(null, "", `#${hash}`);
}

const footerLinks = {
  imoveis: [
    { href: "/imoveis?tipo=Apartamento", label: "Apartamentos" },
    { href: "/imoveis?tipo=Moradia", label: "Moradias" },
    { href: "/imoveis?tipo=Terreno", label: "Terrenos" },
    { href: "/imoveis?tipo=Comercial", label: "Comercial" },
    { href: "/empreendimentos", label: "Empreendimentos" },
    { href: "/imoveis?negocio=arrendar", label: "Arrendar" }
  ],
  empresa: [
    { href: "/quem-somos", label: "Quem Somos" },
    { href: "/quem-somos#equipa", label: "A Nossa Equipa" },
    { href: "/#testemunhos", label: "Testemunhos" },
    { href: "/blog", label: "Blog" },
    { href: "/recrutamento", label: "Recrutamento" },
    { href: "/contacto?pedido=avaliacao", label: "Vender o Meu Im\u00f3vel" }
  ]
} as const;

const socialLinks = [
  { href: "https://www.instagram.com/figueirahome/", label: "Instagram", icon: "instagram" },
  { href: "https://www.facebook.com/FigueiraHome/", label: "Facebook", icon: "facebook" },
  { href: "https://www.youtube.com/@figueirahome", label: "YouTube", icon: "youtube" },
  { href: "https://wa.me/351913702002", label: "WhatsApp", icon: "whatsapp" }
] as const;

export function VideoFooter({ variant = "default" }: { variant?: "default" | "recruitment" }) {
  const locale = localeFromPath(usePathname());
  const t = translations[locale];
  const local = (href: string) => localeHref(href, locale);
  const isRecruitment = variant === "recruitment";
  const opportunityLinks = [
    { href: "/recrutamento#quiz", label: "Questionário de perfil" },
    { href: "/recrutamento#processo", label: "Como funciona" },
    { href: "/recrutamento#formulario", label: "Candidatar-me" },
    { href: "/politica-privacidade", label: "Privacidade no recrutamento" },
  ];
  const companyLinks = (isRecruitment
    ? [
        { href: "/quem-somos", label: "Quem Somos" },
        { href: "/quem-somos#equipa", label: "A Nossa Equipa" },
        { href: "/#testemunhos", label: "Testemunhos" },
        { href: "/blog", label: "Blog" },
        { href: "/recrutamento", label: "Recrutamento" },
      ]
    : footerLinks.empresa).map((item, index) => ({ href: local(item.href), label: t.company[index] }));
  const localizedOpportunityLinks = opportunityLinks.map((item, index) => ({ href: local(item.href), label: t.opportunity[index] }));
  const localizedPropertyLinks = footerLinks.imoveis.map((item, index) => ({ href: local(item.href), label: t.property[index] }));
  return (
    <div lang={locale === "en" ? "en-GB" : locale === "fr" ? "fr-FR" : "pt-PT"} className="relative overflow-hidden bg-[var(--navy)] text-white">
      <Image src={isRecruitment ? "/recrutamento.webp" : "/blog.webp"} alt="" fill priority={false} className="object-cover opacity-70" sizes="100vw" />
      <div className="absolute inset-0 bg-[rgba(5,15,30,0.58)]" />
      <section className="container relative py-16 text-center">
        <h2 className="font-body-heading text-3xl font-extrabold md:text-5xl">{isRecruitment ? t.recruitHeading : t.heading}</h2>
        <p className="mx-auto mt-5 max-w-2xl text-white/72">{isRecruitment ? t.recruitDescription : t.description}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {isRecruitment ? <a href={local("/recrutamento#quiz")} onClick={(e) => jumpToAnchor(e, local("/recrutamento#quiz"))} className="btn btn-gold">{t.apply}</a> : <Link href={local("/contacto?pedido=avaliacao")} className="btn btn-gold">{t.cta}</Link>}
          {isRecruitment ? <a href={local("/recrutamento#processo")} onClick={(e) => jumpToAnchor(e, local("/recrutamento#processo"))} className="btn btn-outline-light">{t.process}</a> : <Link href={local("/contacto")} className="btn btn-outline-light">{t.team}</Link>}
        </div>
      </section>
      <footer className="container relative grid gap-8 border-t border-white/12 py-12 md:grid-cols-4">
        <div>
          <div className="mb-3 inline-flex rounded-sm bg-[var(--gold)] px-3 py-1 text-xs font-extrabold">{t.license}</div>
          <div className="display-font text-2xl font-extrabold">Figueira<span className="text-[var(--gold-l)]">Home</span></div>
          <p className="mt-3 text-sm leading-7 text-white/65">{t.intro}</p>
          <div className="mt-4 flex gap-2">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${social.label} · Figueira Home (${t.newWindow})`}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/25 text-white/85 transition hover:-translate-y-0.5 hover:border-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--navy)] focus:outline-none focus:ring-2 focus:ring-[var(--gold)] focus:ring-offset-2 focus:ring-offset-[var(--navy)]"
              >
                <SocialIcon name={social.icon} />
              </a>
            ))}
          </div>
        </div>
        <FooterCol title={isRecruitment ? t.opportunityTitle : t.propertyTitle} items={isRecruitment ? localizedOpportunityLinks : localizedPropertyLinks} />
        <FooterCol title={t.companyTitle} items={companyLinks} />
        <div>
          <h3 className="mb-4 font-extrabold">{t.contact}</h3>
          <div className="grid gap-3 text-sm text-white/70">
            <p className="flex gap-2"><MapPin size={17} /> Av. do Brasil, 48, 3080-323 Buarcos, Figueira da Foz</p>
            <p className="flex gap-2"><Phone className="mt-0.5 shrink-0" size={17} /><span>{fixedPhone}<small className="block text-white/55">{locale === "pt" ? phoneCallCost(fixedPhone) : t.fixedCost}</small></span></p>
            <p className="flex gap-2"><Smartphone className="mt-0.5 shrink-0" size={17} /><span>{mobilePhone}<small className="block text-white/55">{locale === "pt" ? phoneCallCost(mobilePhone) : t.mobileCost}</small></span></p>
            <p className="flex gap-2"><Mail size={17} /> geral@figueirahome.pt</p>
          </div>
        </div>
        <div className="border-t border-white/12 pt-6 text-xs text-white/55 md:col-span-4 md:flex md:items-center md:justify-between">
          <span>{"\u00a9 2026 Figueira Home \u00b7 Ondaveloz Media\u00e7\u00e3o Imobili\u00e1ria Lda \u00b7 AMI 7968"}</span>
          <div className="mt-3 flex gap-4 md:mt-0">
            <Link href={local("/politica-privacidade")}>{t.privacy}</Link>
            <Link href={local("/politica-cookies")}>{t.cookies}</Link>
            <CookiePreferencesLink locale={locale} />
            <Link href="https://www.livroreclamacoes.pt/">{t.complaints}</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function SocialIcon({ name }: { name: (typeof socialLinks)[number]["icon"] }) {
  const common = { width: 19, height: 19, viewBox: "0 0 24 24", "aria-hidden": true };

  switch (name) {
    case "instagram":
      return <svg {...common} fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>;
    case "facebook":
      return <svg {...common} fill="currentColor"><path d="M13.8 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5H17V3.9c-.4-.1-1.3-.2-2.3-.2-2.3 0-3.9 1.4-3.9 4V10H8v3h2.8v8h3Z" /></svg>;
    case "youtube":
      return <svg {...common} fill="currentColor"><path d="M21.6 7.2a3 3 0 0 0-2.1-2.1C17.7 4.6 12 4.6 12 4.6s-5.7 0-7.5.5A3 3 0 0 0 2.4 7.2C2 9 2 12 2 12s0 3 .4 4.8a3 3 0 0 0 2.1 2.1c1.8.5 7.5.5 7.5.5s5.7 0 7.5-.5a3 3 0 0 0 2.1-2.1c.4-1.8.4-4.8.4-4.8s0-3-.4-4.8ZM10 15.5v-7l6 3.5-6 3.5Z" /></svg>;
    case "whatsapp":
      return <svg {...common} fill="currentColor"><path d="M12 2a9.8 9.8 0 0 0-8.4 14.9L2 22l5.3-1.5A9.8 9.8 0 1 0 12 2Zm0 17.8a8 8 0 0 1-4.1-1.1l-.3-.2-3.1.9.9-3-.2-.3A8 8 0 1 1 12 19.8Zm4.4-6c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.8c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-1.9-1.2 7 7 0 0 1-1.3-1.7c-.1-.2 0-.4.1-.5l.4-.5.2-.4a.5.5 0 0 0 0-.5l-.8-1.8c-.2-.4-.4-.3-.5-.3h-.5c-.2 0-.5.1-.7.4-.2.3-.9.9-.9 2.1 0 1.3.9 2.5 1 2.7.1.2 1.8 2.8 4.4 3.9.6.3 1.1.4 1.5.5.6.2 1.2.2 1.6.1.5-.1 1.4-.6 1.6-1.2.2-.6.2-1.1.1-1.2-.1-.1-.2-.2-.5-.3Z" /></svg>;
  }
}

function FooterCol({ title, items }: { title: string; items: ReadonlyArray<{ href: string; label: string }> }) {
  return (
    <div>
      <h3 className="mb-4 font-extrabold">{title}</h3>
      <ul className="grid gap-2 text-sm text-white/65">
        {items.map((item) => <li key={item.label}>{item.href.includes("#") ? <a href={item.href} onClick={(e) => jumpToAnchor(e, item.href)}>{item.label}</a> : <Link href={item.href}>{item.label}</Link>}</li>)}
      </ul>
    </div>
  );
}
