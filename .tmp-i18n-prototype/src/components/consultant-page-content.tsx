import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Building2, Mail, MessageCircle, Phone } from "lucide-react";
import { notFound } from "next/navigation";
import { PropertyCard } from "@/components/property-card";
import { VideoFooter } from "@/components/video-footer";
import { phoneCallCost } from "@/lib/contact-details";
import { getProperties } from "@/lib/properties";
import { figueiraTeam } from "@/lib/team";

import { getLocalizedTeam } from "@/lib/translation-team-server";
import { getLocalizedProperties } from "@/lib/translation-property-server";
function getMember(slug: string) {
  return figueiraTeam.find((member) => member.id === slug) || null;
}

export async function ConsultantPageContent({ params, locale = "pt" }: { params: Promise<{ slug: string }>; locale?: "pt" | "en" | "fr" }) {
  const prefix = locale === "pt" ? "" : `/${locale}`;
  const original = getMember((await params).slug);
  if (!original) notFound();
  const localized = locale === "pt" ? { member:original, translated:false, reviewed:true } : (await getLocalizedTeam([original], locale, "v1"))[0];
  const { member, translated, reviewed } = localized;
  const t = locale === "en" ? { team:"Figueira Home team", portrait:"Portrait of", call:"Call", email:"Email", talk:"Contact Figueira Home", related:"View associated properties", heading:"Associated properties", none:"No properties currently available.", all:"View all properties", empty:"Published properties assigned to this team member will appear here.", one:"1 property currently available.", many:(n:number) => `${n} properties currently available.`, missing:"This profile is currently available in Portuguese.", propertiesFallback:"Some property information is currently available in Portuguese.", fixedCost:"(cost of a call to a national landline)", mobileCost:"(cost of a call to a national mobile network)" } : locale === "fr" ? { team:"Équipe Figueira Home", portrait:"Portrait de", call:"Appeler", email:"Envoyer un e-mail à", talk:"Contacter Figueira Home", related:"Voir les biens associés", heading:"Biens associés", none:"Aucun bien disponible actuellement.", all:"Voir tous les biens", empty:"Les biens publiés attribués à ce membre de l’équipe apparaîtront ici.", one:"1 bien actuellement disponible.", many:(n:number) => `${n} biens actuellement disponibles.`, missing:"Ce profil est actuellement disponible en portugais.", propertiesFallback:"Certaines informations sur les biens sont actuellement disponibles en portugais.", fixedCost:"(coût d’un appel vers un réseau fixe national)", mobileCost:"(coût d’un appel vers un réseau mobile national)" } : { team:"Equipa Figueira Home", portrait:"Retrato de", call:"Ligar a", email:"Enviar email a", talk:"Falar com a Figueira Home", related:"Ver imóveis associados", heading:"Imóveis associados", none:"Sem imóveis disponíveis neste momento.", all:"Ver todos os imóveis", empty:"Os imóveis publicados atribuídos a este elemento da equipa aparecerão aqui automaticamente.", one:"1 imóvel atualmente disponível.", many:(n:number) => `${n} imóveis atualmente disponíveis.`, missing:"", propertiesFallback:"", fixedCost:"(custo de uma chamada para a rede fixa nacional)", mobileCost:"(custo de uma chamada para a rede móvel nacional)" };

  const properties = (await getProperties()).filter((property) => property.agent?.id === member.id || property.agent_id === member.id);
  const localizedProperties = locale === "pt" ? properties.map((property) => ({ property, translated:false })) : (await getLocalizedProperties(properties, locale, "v1")).filter((item) => item !== null);
  const directContact = member.phone ? `tel:${member.phone.replace(/\s/g, "")}` : member.email ? `mailto:${member.email}` : `${prefix}/contacto`;
  const contactLabel = member.phone ? `${t.call} ${member.name}` : member.email ? `${t.email} ${member.name}` : t.talk;
  const whatsappLink = member.phone ? `https://wa.me/${member.phone.replace(/[^0-9]/g, "")}` : null;
  const propertiesHeading = properties.length === 1 ? t.one : t.many(properties.length);
  const cost = phoneCallCost(member.phone);
  const localizedCost = !cost ? null : cost.includes("fixa") ? t.fixedCost : t.mobileCost;
  const profileBio = member.profile_bio || [member.bio];

  return (
    <>
      <main className="bg-[var(--offwhite)] pt-28">
        <section className="container pb-14 md:pb-20">
          <Link href={`${prefix}/quem-somos#equipa`} className="inline-flex items-center gap-2 text-sm font-extrabold text-[var(--blue)] hover:text-[var(--navy)]"><ArrowLeft size={17} /> {t.team}</Link>
          <div className="mt-8 overflow-hidden rounded-md border border-[var(--border)] bg-white lg:grid lg:grid-cols-[minmax(300px,0.72fr)_1.28fr]">
            <div className="relative min-h-[340px] bg-[var(--navy)] sm:min-h-[420px]">
              {member.id === "leticia-carvalho" ? <div className="absolute inset-8 flex items-center justify-center"><div className="relative aspect-square w-full max-w-full max-h-full overflow-hidden rounded-full"><Image src={member.photo_url} alt={`${t.portrait} ${member.name}`} fill priority sizes="(min-width: 1024px) 38vw, 100vw" className="object-cover object-[center_30%]" /></div></div> : <Image src={member.photo_url} alt={`${t.portrait} ${member.name}`} fill priority sizes="(min-width: 1024px) 38vw, 100vw" className="object-contain p-8" />}
            </div>
            <div className="p-8 sm:p-12">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--blue)]">{t.team}</p>
              <h1 className="section-title mt-4">{member.name}</h1>
              <p className="mt-3 text-lg font-extrabold text-[var(--gold)]" lang={translated ? (locale === "en" ? "en-GB" : "fr-FR") : "pt-PT"}>{member.role}</p>
              {translated && !reviewed && <p lang={locale === "en" ? "en-GB" : "fr-FR"} role="status" className="mt-5 text-sm">{locale === "en" ? "Draft translation — review required." : "Traduction provisoire — vérification requise."}</p>}
              {locale !== "pt" && !translated && <p role="status" className="mt-5 text-sm">{t.missing}</p>}
              <div className="mt-7 max-w-2xl space-y-5 text-[1.05rem] leading-8 text-[var(--muted)]">{profileBio.map((paragraph) => <p lang={translated ? (locale === "en" ? "en-GB" : "fr-FR") : "pt-PT"} key={paragraph}>{paragraph}</p>)}</div>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href={directContact} className="btn btn-primary">{contactLabel} <ArrowUpRight size={16} /></Link>
                {whatsappLink && <a href={whatsappLink} target="_blank" rel="noopener" className="btn btn-outline-dark btn-whatsapp"><MessageCircle size={16} /> WhatsApp</a>}
                <Link href="#imoveis" className="btn btn-outline-dark">{t.related}</Link>
              </div>
              {(member.phone || member.email) && <div className="mt-9 grid gap-3 border-t border-[var(--border)] pt-6 text-sm text-[var(--muted)] sm:grid-cols-2">
                {member.phone && <a href={`tel:${member.phone.replace(/\s/g, "")}`} className="inline-flex items-start gap-3 hover:text-[var(--blue)]"><Phone className="mt-0.5 text-[var(--gold)]" size={18} /><span><strong className="block text-[var(--text)]">{member.phone}</strong><span>{localizedCost}</span></span></a>}
                {member.email && <a href={`mailto:${member.email}`} className="inline-flex items-start gap-3 hover:text-[var(--blue)]"><Mail className="mt-0.5 text-[var(--gold)]" size={18} /><span><strong className="block text-[var(--text)]">{member.email}</strong><span>Email</span></span></a>}
              </div>}
            </div>
          </div>
        </section>

        <section id="imoveis" className="border-t border-[var(--border)] bg-white py-16 md:py-20">
          <div className="container">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--blue)]">{t.heading}</p>
                <h2 className="section-title mt-4">{properties.length ? propertiesHeading : t.none}</h2>
              </div>
              {properties.length > 0 && <Link href={`${prefix}/imoveis`} className="inline-flex items-center gap-2 font-extrabold text-[var(--blue)] hover:text-[var(--navy)]">{t.all} <ArrowUpRight size={18} /></Link>}
            </div>
            {locale !== "pt" && localizedProperties.some((item) => !item.translated) && <p role="status" className="mt-6">{t.propertiesFallback}</p>}
            {properties.length > 0 ? <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{localizedProperties.map((item) => <PropertyCard key={item.property.id} property={item.property} locale={locale} translated={item.translated} />)}</div> : <div className="mt-10 flex max-w-2xl items-start gap-4 rounded-md border border-[var(--border)] bg-[var(--offwhite)] p-6 text-[var(--muted)]"><Building2 className="mt-0.5 shrink-0 text-[var(--gold)]" size={22} /><p>{t.empty}</p></div>}
          </div>
        </section>
      </main>
      <VideoFooter />
    </>
  );
}
