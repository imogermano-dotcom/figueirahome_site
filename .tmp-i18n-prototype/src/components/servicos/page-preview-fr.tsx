// Generated partial preview; source and drafts are validated at build time.

import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import "../../app/(pt)/servicos/servicos.css";
import { ServicosScrollEffects } from "@/components/servicos/scroll-effects";
import { VideoLightboxProvider, VideoCard, CaseFilmButton } from "@/components/servicos/video-lightbox";
import { ServicosContactForm } from "@/components/servicos/contact-form";



const metrics = [
  { value: 8, suffix: " sur 10", label: "Mandats vendus", note: "Parmi les biens dont nous prenons le mandat, 8 sur 10 finissent vendus. 12 derniers mois." },
  { value: 62, suffix: " jours", label: "Délai jusqu'à l'offre acceptée", note: "Médiane des 24 derniers mois, de la prise de mandat jusqu'à l'offre acceptée." },
  { value: 3, suffix: "", label: "Visites avant la conclusion", note: "Moyenne par bien, pour les actes authentiques signés en 2026. La visite virtuelle 3D permet de faire le tri avant la visite sur place." },
  { value: 0, suffix: "", label: "Actes de vente non aboutis", note: "Accompagnement juridique et documentaire du début à la fin du processus." }
];

const steps = [
  { title: "Analyse de vos attentes", text: "Nous vous écoutons en premier lieu : prix souhaité, urgence, engagements financiers et votre situation particulière. La stratégie est construite sur mesure.", icon: <><path d="M21 12a8 8 0 0 1-11.7 7.1L4 20.5l1.4-5A8 8 0 1 1 21 12Z" /><path d="M9 12h.01M12 12h.01M15 12h.01" /></> },
  { title: "Étude de marché", text: "Transactions récentes, concurrence directe, tendances du secteur et connaissance locale. Nous aboutissons à un prix juste, et nous le défendons avec des données.", icon: <><path d="M4 4v16h16" /><path d="M8 20v-6M12.5 20v-10M17 20v-4" /><path d="m7 11 4-4 3 2.5 5-4.5" /></> },
  { title: "Analyse de la documentation", text: "Caderneta predial, titre de propriété, autorisation d'utilisation et certificat énergétique. Nous réglons les points en suspens avant la mise en vente, et non à la porte de l'étude notariale.", icon: <><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" /><path d="M14 3v5h5" /><path d="m9 14.5 2 2 4-4" /></> },
  { title: "Diffusion", text: "Photographies et vidéos professionnelles, visite virtuelle 3D, campagnes payantes, portails nationaux et internationaux et vitrine sur l'Avenida Marginal.", icon: <><path d="M4 10v4a1 1 0 0 0 1 1h2l5 4V5L7 9H5a1 1 0 0 0-1 1Z" /><path d="M16.5 8.5a5 5 0 0 1 0 7M19.5 6a9 9 0 0 1 0 12" /></> },
  { title: "Qualification des acquéreurs", text: "Avant toute visite, nous vérifions la motivation, le budget, le besoin de financement et le délai de décision. Moins de visites, davantage de qualité.", icon: <><path d="M11 10.5a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Z" /><path d="M4.2 19.5a6.9 6.9 0 0 1 10.4-5.9" /><path d="m14.5 18 2 2 4-4.3" /></> },
  { title: "Négociation des offres", text: "Chaque offre est analysée et présentée avec son contexte. Nous ne cédons pas sous la pression ; nous ne cédons que lorsque les données le justifient.", icon: <><path d="M12 4.5V20M8.5 20h7M4 8.5h16" /><path d="M4 8.5v3.9M20 8.5v3.9" /><path d="M1.6 12.4h4.8a2.4 2.4 0 0 1-4.8 0ZM17.6 12.4h4.8a2.4 2.4 0 0 1-4.8 0Z" /></> },
  { title: "Préparation de la signature", text: "CPCV, financement, IMT et coordination avec les avocats, les banques, les solicitadores et les études notariales. Sans mauvaise surprise de dernière minute.", icon: <><path d="M3.5 10h17M4 10 12 4.5 20 10" /><path d="M6.5 10v8M10 10v8M14 10v8M17.5 10v8" /><path d="M3 21h18" /></> },
  { title: "Signature de l'acte authentique", text: "Nous vous accompagnons jusqu'au bout. Vous percevez le montant de votre vente en toute sécurité, en toute transparence et dans les meilleurs délais.", icon: <><path d="M6 3h8.5L19 7.5V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" /><path d="M14.5 3v4.5H19" /><path d="M12 14.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4Z" /><path d="m10.5 13.8-.5 3.7 2-1.1 2 1.1-.5-3.7" /></> },
  { title: "Après-vente", text: "Notre relation ne s'arrête pas à la signature de l'acte. Nous vous accompagnons dans le transfert des contrats d'eau, d'électricité, de gaz et de télécommunications, et nous vous recommandons des entreprises de confiance pour les déménagements, les nettoyages et les travaux de rénovation. Nous restons à votre disposition pour tout ce dont vous aurez besoin.", icon: <><path d="M3.5 10.6 12 4l8.5 6.6V20a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1Z" /><path d="M12 18.2s-2.7-1.7-2.7-3.5a1.65 1.65 0 0 1 2.7-1.25 1.65 1.65 0 0 1 2.7 1.25c0 1.8-2.7 3.5-2.7 3.5Z" /></> }
];

const pillars = [
  { icon: <path d="M12 3v3M5.6 5.6l2.1 2.1M3 12h3M18 12h3M16.3 7.7l2.1-2.1M9 17h6M10 21h4M8.5 17a5.5 5.5 0 1 1 7 0" />, title: "Storytelling avec l'IA", text: "Nous donnons vie au potentiel de votre bien : le jardin avec piscine un après-midi d'été, la terrasse en fin de journée avec le soleil qui descend sur la mer. L'acquéreur ne voit pas des pièces, il s'imagine y vivre.", tag: "Imaginer avant de visiter" },
  { icon: <><rect x="2.5" y="6" width="13" height="12" rx="2.5" /><path d="M15.5 10.5 21.5 7v10l-6-3.5z" /></>, title: "Minifilms avec les conseillers", text: "Le conseiller présente le bien en vidéo et montre l'environnement : accès, commerces, proximité de la mer. Sous-titré en portugais, en anglais et en français, pour Instagram, Facebook, YouTube, TikTok et LinkedIn.", tag: "Visage et confiance" },
  { icon: <><path d="M3 11v2a1 1 0 0 0 1 1h2.5L13 18.5v-13L6.5 10H4a1 1 0 0 0-1 1z" /><path d="M17 9.2a4 4 0 0 1 0 5.6M19.6 6.6a7.5 7.5 0 0 1 0 10.8" /></>, title: "Campagnes payantes sur les réseaux sociaux", text: "Publicité ciblée par localisation, âge, centres d'intérêt et comportement de recherche. Un investissement réel pour placer votre bien devant ceux qui ont l'intention d'acheter.", tag: "Portée ciblée" },
  { icon: <path d="m12 3 2.6 5.6 6.1.8-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.3 9.4l6.1-.8z" />, title: "Mise en avant sur Idealista", text: "Nous positionnons votre bien en tête de liste du plus grand portail du pays. Sur les premières positions, on reçoit des contacts ; en quatrième page, on ne reçoit que le silence.", tag: "Premières places" }
];

const flowSteps = [
  ["Croisement des profils", "L'IA analyse l'ensemble du portefeuille et identifie les clients dont les préférences correspondent à votre bien. En quelques minutes, et non en quelques jours."],
  ["Contact proactif", "Des centaines d'acquéreurs contactés simultanément, de manière personnalisée et prioritaire, sans qu'aucun ne reste sans réponse."],
  ["Qualification finale par le conseiller", "Ceux qui manifestent un intérêt réel sont transmis au conseiller, qui valide la motivation, le budget et le délai avant de programmer la visite."]
];

const vsteps = [
  ["Identifier le potentiel", "Avant le tournage, nous analysons votre bien et identifions les atouts qui sauront toucher le bon acquéreur. Un jardin devient un après-midi en famille. Une terrasse, un moment de paix en fin de journée. Un grand séjour, une famille réunie."],
  ["Réaliser le minifilm", "Le conseiller présente le bien en vidéo, à la première personne. L'intelligence artificielle complète les scénarios de vie : piscine dans le jardin, barbecue le week-end, quelqu'un qui lit sur la terrasse en fin d'après-midi. Un contenu à fort impact émotionnel immédiat, que peu d'acteurs proposent encore au Portugal."],
  ["Campagne payante sur les réseaux sociaux", "Instagram, Facebook, YouTube, TikTok et LinkedIn. Des campagnes payantes et ciblées qui touchent des milliers d'acquéreurs potentiels, y compris ceux qui ne cherchaient même pas de logement. Plus les personnes voient votre bien, plus il est facile d'obtenir le prix que vous souhaitez."]
];

const cases = [
  { ref: "FH2560", title: "Appartement T1 dans un emplacement privilégié · Figueira da Foz", badge: "sold", badgeLabel: "✓ Vendu", metrics: [["121", "prospects générés", true], ["8", "jours jusqu'à l'acceptation d'une offre", true], ["1", "visite sur place", false], ["0%", "négociation · vendu au prix demandé", false]], neverPortals: true, note: "Une seule visite sur place a suffi pour générer l'offre.", videoId: "d2JKQDHVWlA", filmLabel: "La campagne qui a permis de vendre ce bien" },
  { ref: "FH2562", title: "Appartement · Opportunité de vacances", badge: "sold", badgeLabel: "✓ Vendu", metrics: [["193", "prospects générés", true], ["15", "jours jusqu'à l'acceptation d'une offre", true], ["1", "visite sur place", false], ["-9,4%", "négociation par rapport au prix affiché", false]], neverPortals: true, note: "193 prospects et une seule visite sur place ont suffi pour conclure en 15 jours.", videoId: "Zlvdk9bXINo", filmLabel: "La campagne qui a permis de vendre ce bien" },
  { ref: "FH2520", title: "Étage de maison T4 avec garage et annexe", badge: "sold", badgeLabel: "Réservé", metrics: [["350", "prospects générés", true], ["92", "jours jusqu'à l'acceptation d'une offre", true], ["3", "visites sur place", false], ["-5,5%", "négociation par rapport au prix affiché", false]], neverPortals: false, note: "Bien d'une plus grande complexité : la négociation reste néanmoins inférieure à la moyenne du marché, qui varie entre 3 % et 10 %.", videoId: "OxEWkBn9_MA", filmLabel: "La campagne qui a conduit à la réservation" },
  { ref: "FH2550", title: "T3 rénové avec garage · Plage de Buarcos", badge: "live", badgeLabel: "En campagne", metrics: [["691", "leads générés", true], ["49", "jours de campagne", true], ["6", "visites sur place", false, true]], neverPortals: false, note: "En phase de pré-vente sur les réseaux sociaux, avant même d'être mis en ligne sur les portails.", videoId: "BKgx7KK7Eaw", filmLabel: "La campagne actuellement en ligne" },
  { ref: "FH2573", title: "T2 vue mer · Résidence de luxe · Face à la plage", badge: "live", badgeLabel: "En campagne", metrics: [["344", "leads générés", true], ["34", "jours de campagne", true], ["420.000 €", "prix demandé", false, true]], neverPortals: false, note: "Bien de luxe : 344 leads qualifiés en 34 jours, en pré-vente exclusive.", videoId: "zFIIaplJ3Pc", filmLabel: "La campagne actuellement en ligne" },
  { ref: "FH2578", title: "T2 au centre de Figueira da Foz · Prêt à habiter", badge: "live", badgeLabel: "En campagne", metrics: [["276", "leads générés", true], ["27", "jours de campagne", true], ["2", "visites sur place", false, true]], neverPortals: false, note: "En phase de qualification des acheteurs avant d'être mis en ligne sur les portails.", videoId: "H4rUsvUGo5g", filmLabel: "La campagne actuellement en ligne" }
] as const;

const videos = [
  { id: "EMpiceuEeOw", ref: "FH2581", title: "Maison T5 avec studio indépendant · Quinta da Borloteira" },
  { id: "OOFDXHvgfdY", ref: "FH2283DN", title: "Bellevue · Commerces et bureaux dans le Bairro Novo" },
  { id: "CH1rrammR68", ref: "FH2572", title: "T4 en ville avec garage · Excellent état" },
  { id: "aG-n_M70cq4", ref: "FH2571", title: "T2 avec terrasse au centre · Prêt à habiter" },
  { id: "zFzWfBXrERg", ref: "FH2450B", title: "Maison T2+T2 rénovée · À 100 m de la plage de Buarcos" },
  { id: "LMtjiYwZG8A", ref: "FH2580", title: "T3 neuf à louer · Buarcos", flag: "Réservé" }
] as const;

// Bandeiras como imagens WebP de <1KB em public/servicos/flags/<iso2>.webp (de flagcdn.com).
// Antes eram emoji com a fonte Noto Color Emoji (~900KiB no caminho crítico: FCP 5,9s e
// LCP 7,0s no PageSpeed mobile, 2026-10-09).
function Flag({ code, name }: { code: string; name?: string }) {
  return <Image src={`/servicos/flags/${code}.webp`} alt="" width={24} height={16} title={name} />;
}

const countries = [
  { flags: ["pt"], name: "Portugal", portals: ["Figueira Home", "Supercasa", "Idealista", "Imovirtual", "Casas na Web", "Net Anúncio", "Mitula", "OLX"] },
  { flags: ["gb"], name: "Royaume-Uni", portals: ["propertiesinportugal.uk", "Zoopla", "Primelocation"], soon: "Rightmove — en cours d'analyse" },
  { flags: ["fr"], name: "France", portals: ["immobilierportugal.fr", "Propriétés Le Figaro"] },
  { flags: ["de", "at"], name: "Allemagne / Autriche", portals: ["Immowelt", "Immonet"] },
  { flags: ["us"], name: "États-Unis", portals: ["Realtor.com"] },
  { flags: ["br"], name: "Brésil", portals: ["portugalcasas.com.br"] }
] as const;

const properstarFlags = [
  ["Belgique", "be"], ["Pays-Bas", "nl"], ["Suisse", "ch"], ["Pologne", "pl"], ["Roumanie", "ro"], ["Grèce", "gr"],
  ["Chypre", "cy"], ["Suède", "se"], ["Danemark", "dk"], ["Luxembourg", "lu"], ["Canada", "ca"], ["Mexique", "mx"],
  ["Chine", "cn"], ["Inde", "in"], ["Japon", "jp"], ["Singapour", "sg"], ["Malaisie", "my"], ["Émirats arabes unis", "ae"],
  ["Qatar", "qa"], ["Hong Kong", "hk"], ["Philippines", "ph"], ["Australie", "au"], ["Nouvelle-Zélande", "nz"], ["Afrique du Sud", "za"], ["Maurice", "mu"]
] as const;

const techCards = [
  { icon: <><path d="M3.5 8.5 12 4l8.5 4.5v7L12 20l-8.5-4.5z" /><path d="M12 12v8M3.5 8.5 12 12l8.5-3.5" /></>, title: "Visite virtuelle 3D", text: "L'acheteur parcourt votre bien à toute heure, de n'importe où dans le monde, et peut mesurer les espaces dans l'environnement virtuel pour vérifier si les meubles tiennent, avant même de le visiter." },
  { icon: <><circle cx="6" cy="7" r="2.5" /><circle cx="18" cy="17" r="2.5" /><path d="M8.5 7H13a3.5 3.5 0 0 1 3.5 3.5V15M15.5 17H11a3.5 3.5 0 0 1-3.5-3.5V9.5" /></>, title: "Matching par IA", text: "Croisement automatique entre les caractéristiques de votre bien et les préférences de tous les acheteurs du portefeuille. L'acheteur idéal se trouve peut-être déjà dans notre base de données." },
  { icon: <><rect x="4" y="7" width="16" height="12" rx="3.5" /><path d="M12 3v4M9 12v2M15 12v2M9.5 16.5h5" /></>, title: "Qualification par IA", text: "Tri automatique des personnes intéressées 24/7, dans toutes les langues, avec collecte des informations essentielles avant que le contact n'arrive au conseiller. Aucune opportunité manquée.", badge: "En cours de développement" },
  { icon: <><rect x="3" y="4" width="18" height="16" rx="2.5" /><path d="M3 9h18M7.5 13h4M7.5 16.5h7" /></>, title: "Portail du propriétaire", text: "Tout ce qui est réalisé pour votre bien et ce qu'il a déjà rapporté, en temps réel : campagnes en cours, contacts générés, visites effectuées et avis des personnes ayant visité le logement. Sans avoir à téléphoner pour demander.", badge: "Bientôt disponible" }
];

const ai247Cards = [
  { icon: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5.2l3.2 2" /></>, title: "Réponse immédiate", text: "L'agent répond instantanément à toute question sur votre bien : caractéristiques, prix, localisation et disponibilité pour une visite." },
  { icon: <><circle cx="12" cy="12" r="9" /><path d="M3.2 12h17.6M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18z" /></>, title: "Toutes les langues", text: "Les acheteurs britanniques, français, allemands ou brésiliens bénéficient de la même qualité de service qu'un client portugais." },
  { icon: <><rect x="3.5" y="5" width="17" height="15.5" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4M9.5 14.6l1.9 1.9 3.4-3.7" /></>, title: "Planification des visites", text: "Lorsque le client est qualifié, l'agent planifie la visite avec le conseiller, sans délai, sans attente, sans opportunité manquée." },
  { icon: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></>, title: "Contact proactif", text: "En plus de répondre, l'agent contacte activement des centaines d'acquéreurs de notre base de données dont le profil correspond à votre bien immobilier." }
];

const aboutStats = [
  { value: "+300 familles", label: "Satisfaites depuis 2009" },
  { value: "62 jours", label: "Jusqu'à l'offre acceptée, à 97 % du prix demandé. Médianes des 24 derniers mois" },
  { value: "0 actes authentiques échoués", label: "Documentation toujours en règle pour la signature de l'acte authentique" }
];

const team = [
  { photo: "sofia-monteiro", role: "Associée et Gérante", name: "Sofia Monteiro", bio: "Responsable du suivi des dossiers, de la documentation et de la préparation des actes authentiques." },
  { photo: "miguel-germano", role: "Directeur commercial", name: "Miguel Germano", bio: "Active dans l'intermédiation immobilière depuis 2006, avec une expérience commerciale et de gestion d'agences." },
  { photo: "alexandra-santos", role: "Consultante", name: "Alexandra Santos", bio: "Formée en design de communication et production audiovisuelle ; allie proximité, écoute et communication claire." },
  { photo: "giulia-almeida", role: "Audiovisuel", name: "Giulia Almeida", bio: "Monteuse vidéo, avec une expérience de production audiovisuelle pour des marques et des projets technologiques." },
  { photo: "alexsandra-ferreira", role: "Consultante", name: "Alexsandra Ferreira", bio: "Forte d'une expérience en vente, elle accompagne chaque client avec transparence, honnêteté et dévouement." },
  { photo: "sandra-silva", role: "Consultante", name: "Sandra Silva", bio: "Consultante immobilière dédiée à simplifier chaque décision avec proximité, confiance et transparence." }
] as const;

const precoNums = [
  { value: "97%", label: "Du prix demandé obtenu", note: "Médiane des 24 derniers mois." },
  { value: "62 jours", label: "Jusqu'à l'offre acceptée", note: "Médiane des 24 derniers mois, de la prise de mandat jusqu'à l'offre acceptée." },
  { value: "8 sur 10", label: "Mandats vendus", note: "12 derniers mois." }
];

export default function ServicosPage() {
  return (
    <>
      <ServicosScrollEffects />
      <main className="servicos-page" id="top">
        <VideoLightboxProvider locale="fr" contentTranslated>

          {/* 1. HERO */}
          <section className="hero">
            <span className="hero__aura" aria-hidden="true" />
            <span className="hero__aura hero__aura--2" aria-hidden="true" />
            <div className="wrap hero__inner">
              <div>
                <span className="eyebrow"><span className="dot" /> <span lang="fr">{" Figueira da Foz · Médiation Immobilière"}</span></span>
                <h1><span lang="fr">{"Votre bien entre "}</span><em><span lang="fr">{"les meilleures mains"}</span></em></h1>
                <p className="hero__sub"><span lang="fr">{"La stratégie idéale pour vendre bien et rapidement."}</span></p>
                <div className="hero__actions">
                  <a href="#contacto" className="btn btn--gold"><span lang="fr">{"Parler à un conseiller"}</span></a>
                  <a href="#resultados" className="btn btn--ghost"><span lang="fr">{"Voir des résultats réels"}</span></a>
                </div>
                <a href="#contacto" className="hero__val" data-intent="avaliacao"><span className="hero__val__txt"><span lang="fr">{" "}</span><b><span lang="fr">{"Vous souhaitez connaître la valeur de votre bien immobilier ?"}</span></b><span lang="fr">{" "}</span><i><span lang="fr">{"Estimation gratuite et sans engagement, réalisée par des professionnels qui suivent le marché de Figueira da Foz au quotidien."}</span></i><span lang="fr">{" "}</span></span><span lang="fr">{" "}</span><span className="btn btn--gold btn--sm"><span lang="fr">{"Demander une estimation"}</span></span></a>
                <div className="hero__badges">
                  <div className="hero__badge"><b>97%</b><span><span lang="fr">{"Du prix demandé obtenu"}</span></span></div>
                  <div className="hero__badge"><b><span lang="fr">{"Depuis 2009"}</span></b><span><span lang="fr">{"Expérience locale"}</span></span></div>
                  <div className="hero__badge"><b><span lang="fr">{"+300 familles"}</span></b><span><span lang="fr">{"Ils nous ont déjà fait confiance"}</span></span></div>
                </div>
              </div>
              <figure className="hero__foto">
                <Image lang="fr" src="/servicos/hero-vendido.webp" alt={"Une famille serrant la main à deux conseillers Figueira Home devant une maison, avec le panneau Vendu dans le jardin"} width={720} height={857} priority />
                <figcaption><span lang="fr">{"233 408 130 — coût d'un appel vers un opérateur fixe national."}</span></figcaption>
              </figure>
            </div>
            <div className="scroll-hint" aria-hidden="true"><span><span lang="fr">{"Défiler"}</span></span><i /></div>
          </section>

          {/* 2. MÉTRICAS */}
          <section className="section section--tight">
            <div className="wrap">
              <div className="section-head section-head--center reveal">
                <span className="eyebrow"><span className="dot" /> <span lang="fr">{" Résultats"}</span></span>
                <h2><span lang="fr">{"Des chiffres qui parlent d'eux-mêmes"}</span></h2>
                <p className="lead"><span lang="fr">{"Indicateurs réels de notre activité : ce qu'un propriétaire peut attendre lorsqu'il confie son bien à Figueira Home."}</span></p>
              </div>
              <div className="metrics">
                {metrics.map((m) => (
                  <article key={m.label} className="metric reveal">
                    <div lang="fr" className="metric__value" data-count={m.value} data-suffix={m.suffix}>0</div>
                    <div className="metric__label"><span lang="fr">{m.label}</span></div>
                    <p className="metric__note"><span lang="fr">{m.note}</span></p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 3. O NOSSO PROCESSO */}
          <section className="section section--soft" id="processo">
            <div className="wrap">
              <div className="section-head reveal">
                <span className="eyebrow"><span className="dot" /> <span lang="fr">{" Notre processus"}</span></span>
                <h2><span lang="fr">{"Neuf étapes. Rien n'est laissé au hasard."}</span></h2>
                <p className="lead"><span lang="fr">{"De la première conversation au suivi après-vente, chaque étape a des objectifs clairs, des responsables définis et des délais convenus avec vous."}</span></p>
              </div>
              <div className="steps">
                {steps.map((s, index) => (
                  <article key={s.title} className="step reveal">
                    <div className="step__head">
                      <div className="step__num">{String(index + 1).padStart(2, "0")}</div>
                      <span className="step__ico" aria-hidden="true"><svg viewBox="0 0 24 24">{s.icon}</svg></span>
                    </div>
                    <h3><span lang="fr">{s.title}</span></h3>
                    <p><span lang="fr">{s.text}</span></p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 4. DIVULGAÇÃO EM DETALHE */}
          <section className="section dark" id="divulgacao">
            <div className="wrap">
              <div className="section-head reveal">
                <span className="eyebrow"><span className="dot" /> <span lang="fr">{" Diffusion en détail"}</span></span>
                <h2><span lang="fr">{"Votre bien vu par ceux qui veulent vraiment l'acquérir"}</span></h2>
                <p className="lead"><span lang="fr">{"Il ne suffit pas de publier. Nous construisons un récit autour de votre bien et le faisons parvenir, grâce à un investissement publicitaire et à la technologie, au profil d'acquéreur adapté."}</span></p>
              </div>
              <div className="pillars">
                {pillars.map((p) => (
                  <article key={p.title} className="pillar reveal">
                    <div className="pillar__icon" aria-hidden="true"><svg viewBox="0 0 24 24">{p.icon}</svg></div>
                    <h3><span lang="fr">{p.title}</span></h3>
                    <p><span lang="fr">{p.text}</span></p>
                    <span className="tag"><span lang="fr">{p.tag}</span></span>
                  </article>
                ))}
              </div>

              <div className="ai-block reveal">
                <div className="ai-block__head">
                  <span className="eyebrow"><span className="dot" /> <span lang="fr">{" Base de données active"}</span></span>
                  <h3><span lang="fr">{"Un agent d'IA qui contacte simultanément des centaines d'acquéreurs"}</span></h3>
                  <p><span lang="fr">{"Dès que votre bien entre dans notre portefeuille, notre IA croise l'ensemble de la base de données d'acquéreurs et d'investisseurs et contacte en quelques minutes tous les profils compatibles, avant même la publication sur les portails immobiliers."}</span></p>
                </div>
                <div className="flow">
                  {flowSteps.map(([title, text], index) => (
                    <Fragment key={title}>
                      <div className="flow__step reveal">
                        <div className="flow__n">{index + 1}</div>
                        <h4><span lang="fr">{title}</span></h4>
                        <p><span lang="fr">{text}</span></p>
                      </div>
                      {index < flowSteps.length - 1 && <div className="flow__arrow" aria-hidden="true">→</div>}
                    </Fragment>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 5. A DIFERENÇA */}
          <section className="section" id="diferenca">
            <div className="wrap">
              <div className="manifesto">
                <div className="reveal">
                  <span className="eyebrow"><span className="dot" /> <span lang="fr">{" La différence"}</span></span>
                  <p className="manifesto__quote"><span lang="fr">{"Des photos simples du bien sur les portails ou un mini-film dans lequel le conseiller raconte ce que représente le fait de vivre ici : lequel a le plus d'impact ?"}</span></p>
                </div>
                <div className="manifesto__text reveal">
                  <p><span lang="fr">{"La réponse est simple : les gens "}</span><strong><span lang="fr">{"se connectent avec des personnes"}</span></strong><span lang="fr">{", pas avec des photographies. Lorsque le conseiller apparaît en vidéo, il présente le bien avec émotion et détail, et l'intelligence artificielle transforme l'espace en scènes de vie réelles. L'impact est incomparable."}</span></p>
                  <p><span lang="fr">{"Il s'agit de "}</span><strong><span lang="fr">{"marketing actif"}</span></strong><span lang="fr">{". Votre bien apparaît à des personnes qui ne le cherchaient même pas, mais qui, en regardant la vidéo, s'imaginent aussitôt y vivre. C'est ainsi que naissent davantage d'offres et de meilleurs prix de vente."}</span></p>
                  <span className="manifesto__hl"><span lang="fr">{"Beaucoup de nos biens sont vendus à ce stade, sans jamais apparaître sur les portails."}</span></span>
                </div>
              </div>
              <div className="vsteps">
                {vsteps.map(([title, text], index) => (
                  <article key={title} className="vstep reveal">
                    <div className="vstep__n">{String(index + 1).padStart(2, "0")}</div>
                    <h3><span lang="fr">{title}</span></h3>
                    <p><span lang="fr">{text}</span></p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 6. RESULTADOS REAIS */}
          <section className="section section--soft" id="resultados">
            <div className="wrap">
              <div className="section-head section-head--center reveal">
                <span className="eyebrow"><span className="dot" /> <span lang="fr">{" Résultats concrets"}</span></span>
                <h2><span lang="fr">{"Ce que nous obtenons : des résultats chiffrés réels"}</span></h2>
                <p className="lead"><span lang="fr">{"Données issues des actes authentiques de 2026. Chaque bien, chaque transaction : des résultats qui parlent d'eux-mêmes."}</span></p>
              </div>

              <h3 className="leadbar__t"><span lang="fr">{"Comment l'acquéreur est-il arrivé jusqu'à vous ?"}</span></h3>
              <div className="leadbar reveal">
                <div className="leadbar__item">
                  <div className="leadbar__v" data-count="40" data-suffix="%">0</div>
                  <div className="leadbar__l"><span lang="fr">{"Acheteurs issus des réseaux sociaux"}</span></div>
                  <div className="leadbar__c"><span lang="fr">{"campagnes et site internet propre"}</span></div>
                </div>
                <div className="leadbar__item">
                  <div className="leadbar__v" data-count="40" data-suffix="%">0</div>
                  <div className="leadbar__l"><span lang="fr">{"Acheteurs issus de l'agence"}</span></div>
                  <div className="leadbar__c"><span lang="fr">{"contacts parvenus à l'agence"}</span></div>
                </div>
                <div className="leadbar__item">
                  <div className="leadbar__v" data-count="20" data-suffix="%">0</div>
                  <div className="leadbar__l"><span lang="fr">{"Passage en agence"}</span></div>
                  <div className="leadbar__c"><span lang="fr">{"ceux qui poussent la porte"}</span></div>
                </div>
                <div className="leadbar__item">
                  <div className="leadbar__v" data-count="20" data-suffix="%">0</div>
                  <div className="leadbar__l"><span lang="fr">{"Vendus sans contact issu des portails"}</span></div>
                  <div className="leadbar__c"><span lang="fr">{"aucun contact n'est venu d'un portail"}</span></div>
                </div>
              </div>

              <div className="cases">
                {cases.map((c) => (
                  <article key={c.ref} className="case reveal">
                    <div className="case__head">
                      <div className="case__ref">{c.ref}</div>
                      <div className="case__title"><span lang="fr">{c.title}</span></div>
                      <span className={`case__badge case__badge--${c.badge}`}><span lang="fr">{c.badgeLabel}</span></span>
                    </div>
                    <div className="case__body">
                      <div className="case__metrics">
                        {c.metrics.map(([v, l, hl, wide]) => (
                          <div key={l} className={`cm${hl ? " cm--hl" : ""}${wide ? " cm--wide" : ""}`}><div className="cm__v">{v}</div><div className="cm__l"><span lang="fr">{l}</span></div></div>
                        ))}
                      </div>
                      {c.neverPortals && <div className="case__flag"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5 9 17.5 20 6.5" /></svg><span><span lang="fr">{"Le bien n'a jamais été publié sur les portails"}</span></span></div>}
                      <p className="case__note"><span lang="fr">{c.note}</span></p>
                      <CaseFilmButton id={c.videoId} reference={c.ref} label={c.filmLabel} />
                    </div>
                  </article>
                ))}
              </div>

              <div className="section-head section-head--center reveal videos-head">
                <span className="eyebrow"><span className="dot" /> <span lang="fr">{" Plus de mini-films"}</span></span>
                <h2><span lang="fr">{"Autres campagnes actuellement diffusées"}</span></h2>
                <p className="lead"><span lang="fr">{"Chaque bien dispose de son mini-film, réalisé par le conseiller qui l'accompagne. Cliquez sur l'un d'eux pour le visionner : ce sont des campagnes en cours."}</span></p>
              </div>
              <div className="videos">
                {videos.map((v) => <VideoCard key={v.ref} id={v.id} reference={v.ref} title={v.title} flag={"flag" in v ? v.flag : undefined} />)}
              </div>
            </div>
          </section>

          {/* 7. DUAS FASES */}
          <section className="section" id="fases">
            <div className="wrap">
              <div className="section-head reveal">
                <span className="eyebrow"><span className="dot" /> <span lang="fr">{" Stratégie en deux phases"}</span></span>
                <h2><span lang="fr">{"Deux phases, une stratégie, toujours pensée pour vous"}</span></h2>
                <p className="lead"><span lang="fr">{"Si votre bien est vendu pendant la phase réseaux sociaux, c'est parfait. Sinon, nous passons à la seconde phase, avec la même qualité et la même rigueur."}</span></p>
              </div>
              <div className="phases">
                <article className="phase reveal">
                  <div className="phase__head">
                    <div className="phase__n">1</div>
                    <div><div className="phase__t"><span lang="fr">{"Prévente sur les réseaux sociaux"}</span></div><div className="phase__s"><span lang="fr">{"Avant d'entrer sur un portail"}</span></div></div>
                  </div>
                  <ul className="phase__list">
                    <li><span lang="fr">{"Analyse du potentiel et réalisation du mini-film avec conseiller et IA"}</span></li>
                    <li><span lang="fr">{"Campagne payante sur Instagram, Facebook, YouTube, TikTok et LinkedIn"}</span></li>
                    <li><span lang="fr">{"Agent IA qui contacte activement les acheteurs de la base de données"}</span></li>
                    <li><span lang="fr">{"Qualification des leads et prise de rendez-vous de visite par les conseillers"}</span></li>
                    <li><span lang="fr">{"Message d'exclusivité — « Soyez le premier à visiter »"}</span></li>
                  </ul>
                </article>
                <article className="phase phase--2 reveal">
                  <div className="phase__head">
                    <div className="phase__n">2</div>
                    <div><div className="phase__t"><span lang="fr">{"Marché ouvert sur les portails"}</span></div><div className="phase__s"><span lang="fr">{"Si nécessaire, avec mise en avant garantie"}</span></div></div>
                  </div>
                  <ul className="phase__list">
                    <li><span lang="fr">{"Publication dans 33 pays et sur plus de 70 portails nationaux et internationaux"}</span></li>
                    <li><span lang="fr">{"Mise en avant en tête des résultats sur Idealista — nous payons pour être vu en premier"}</span></li>
                    <li><span lang="fr">{"Flyers de proximité distribués dans le quartier — il arrive souvent que l'acheteur habite à deux rues"}</span></li>
                    <li><span lang="fr">{"Plaque avec QR Code — il suffit de scanner avec son téléphone pour parler immédiatement à notre agent IA"}</span></li>
                    <li><span lang="fr">{"Visite virtuelle 3D disponible — l'acheteur parcourt le bien avant de se déplacer"}</span></li>
                    <li><span lang="fr">{"Agent IA disponible 24/7, dans n'importe quelle langue — répond immédiatement aux questions et, en cas d'intérêt réel, oriente vers un conseiller"}</span></li>
                  </ul>
                </article>
              </div>
            </div>
          </section>

          {/* 8. PRESENÇA INTERNACIONAL */}
          <section className="section section--soft" id="internacional">
            <div className="wrap">
              <div className="section-head section-head--center reveal">
                <span className="eyebrow"><span className="dot" /> <span lang="fr">{" Présence internationale"}</span></span>
                <h2><span lang="fr">{"Votre bien publié dans 33 pays"}</span></h2>
                <p className="lead"><span lang="fr">{"Portails référencés et confirmés sur les principaux marchés acquéreurs de l'immobilier portugais, et 27 pays supplémentaires grâce au réseau mondial Properstar."}</span></p>
              </div>

              <div className="intl-banner reveal">
                <div className="intl-banner__item"><b>33</b><span><span lang="fr">{"Pays"}</span></span></div>
                <div className="intl-banner__item"><b>40+</b><span><span lang="fr">{"Portails"}</span></span></div>
                <div className="intl-banner__item"><b>3</b><span><span lang="fr">{"Langues des campagnes"}</span></span></div>
                <div className="intl-banner__item"><b>24/7</b><span><span lang="fr">{"Visite virtuelle"}</span></span></div>
              </div>

              <div className="countries">
                {countries.map((c) => (
                  <article key={c.name} className="country reveal">
                    <div className="country__head">{c.flags.map((f) => <span key={f} className="country__flag"><Flag code={f} /></span>)}<span className="country__name"><span lang="fr">{c.name}</span></span></div>
                    <ul className="portals">
                      {c.portals.map((p) => <li key={p}>{p}</li>)}
                      {"soon" in c && c.soon && <li className="is-soon"><span lang="fr">{c.soon}</span></li>}
                    </ul>
                  </article>
                ))}

                <article className="country country--wide reveal">
                  <div className="country__head"><span className="country__flag"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></svg></span><span className="country__name"><span lang="fr">{"27 autres pays via Properstar Global"}</span></span></div>
                  <p style={{ fontSize: ".89rem", color: "var(--muted-fg)", margin: 0 }}><span lang="fr">{"Une seule publication, diffusée automatiquement sur les portails partenaires du réseau international Properstar."}</span></p>
                  <div lang="fr" className="flags" role="img" aria-label={"Drapeaux des pays du réseau Properstar Global"}>
                    {properstarFlags.map(([name, code]) => <span key={name}><Flag code={code} name={name} /></span>)}
                  </div>
                  <div className="premium">
                    <span className="premium__label"><span lang="fr">{"Portails premium mondiaux"}</span></span>
                    <div className="premium__items"><span>Luxury Estate</span><span>Property Portal</span></div>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* 9. TECNOLOGIA */}
          <section className="section" id="tecnologia">
            <div className="wrap">
              <div className="section-head reveal">
                <span className="eyebrow"><span className="dot" /> <span lang="fr">{" Technologie"}</span></span>
                <h2><span lang="fr">{"Des outils qui travaillent pour vous, 24 heures par jour"}</span></h2>
                <p className="lead"><span lang="fr">{"Nous investissons dans la technologie pour une raison simple : vendre plus vite, avec moins de contraintes pour vous et avec des acquéreurs mieux préparés."}</span></p>
              </div>
              <div className="tech">
                {techCards.map((t) => (
                  <article key={t.title} className="tech__card reveal">
                    {t.badge && <span className="badge-soon"><span lang="fr">{t.badge}</span></span>}
                    <div className="tech__icon" aria-hidden="true"><svg viewBox="0 0 24 24">{t.icon}</svg></div>
                    <h3><span lang="fr">{t.title}</span></h3>
                    <p><span lang="fr">{t.text}</span></p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 10. AGENTE DE IA 24/7 */}
          <section className="section dark" id="ia-247">
            <div className="wrap">
              <div className="ai247">
                <div className="reveal">
                  <span className="eyebrow"><span className="dot" /> <span lang="fr">{" Toujours disponible"}</span></span>
                  <h2><span lang="fr">{"À 4 heures du matin comme à 4 heures de l’après-midi, vous ne perdez jamais un client"}</span></h2>
                  <p className="lead" style={{ marginTop: 18 }}><span lang="fr">{"Aucune demande ne reste sans réponse. Aucun client n'est perdu par manque de disponibilité. Notre agent d'IA est toujours présent, dans toutes les langues et à toute heure."}</span></p>
                </div>
                <div className="ai247__cards">
                  {ai247Cards.map((c) => (
                    <article key={c.title} className="ai247__card reveal">
                      <span className="ai247__ico" aria-hidden="true"><svg viewBox="0 0 24 24">{c.icon}</svg></span>
                      <div><h3><span lang="fr">{c.title}</span></h3><p>{c.text}</p></div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 11. A NOSSA GARANTIA */}
          <section className="section guarantee" id="garantia">
            <div className="wrap guarantee__inner reveal">
              <div className="guarantee__seal" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2.5 4.5 6v6.2c0 4.6 3.2 7.9 7.5 9.3 4.3-1.4 7.5-4.7 7.5-9.3V6z" /><path d="m8.8 12.2 2.2 2.2 4.3-4.6" /></svg></div>
              <span className="eyebrow"><span className="dot" /> <span lang="fr">{" Notre garantie"}</span></span>
              <h2><span lang="fr">{"Nous nous engageons par écrit"}</span></h2>
              <p className="guarantee__text"><span lang="fr">{"Si un point du plan de marketing convenu n'est pas respecté, vous avez le droit de résilier le contrat de mandat immobilier. Sans pénalités, sans discussion."}</span></p>
              <p className="guarantee__quote"><span lang="fr">{"Ne choisissez pas une agence pour la marque qu'elle représente, mais pour le service qu'elle propose."}</span></p>
            </div>
          </section>

          {/* 12. QUEM SOMOS */}
          <section className="section section--soft" id="quem-somos">
            <div className="wrap">
              <div className="about">
                <div className="reveal">
                  <span className="eyebrow"><span className="dot" /> <span lang="fr">{" Qui sommes-nous"}</span></span>
                  <h2><span lang="fr">{"Agence immobilière locale, à la vision actuelle"}</span></h2>
                  <p className="lead" style={{ marginTop: 18 }}><span lang="fr">{"Figueira Home a vu le jour en 2009 et est une équipe locale, agréée par l'IMPIC sous le numéro AMI 7968, qui assure l'achat, la vente et la location de biens immobiliers — et, prochainement, également l'intermédiation en crédit. Ce qui nous distingue, c'est notre manière de travailler : des mini-films et une photographie professionnelle pour chaque bien, et l'intelligence artificielle là où elle excelle — retravailler l'image, préparer les présentations, analyser le marché et répondre rapidement à chaque demande."}</span></p>
                  <p className="lead"><span lang="fr">{"Nous sommes parmi les premiers à adopter chaque nouvel outil, mais nous ne retenons que celui qui se traduit par un meilleur service. Et il est une ligne que nous ne franchissons pas : "}</span><b><span lang="fr">{"une bonne affaire n'en est une que si elle sert les deux parties"}</span></b><span lang="fr">{" — l'acquéreur comme le vendeur. Nous préférons renoncer à une transaction plutôt que de créer un problème à un client."}</span></p>
                  <div className="about__stats">
                    {aboutStats.map((s) => (
                      <div key={s.value} className="about__stat"><b><span lang="fr">{s.value}</span></b><span><span lang="fr">{s.label}</span></span></div>
                    ))}
                  </div>
                </div>
                <div className="reveal">
                  <h3 className="team__title"><span lang="fr">{"Une équipe qui connaît votre prochaine étape"}</span></h3>
                  <div className="team">
                    {team.map((t) => (
                      <article key={t.name} className="team__card">
                        <Image className="team__photo" src={`/servicos/team-${t.photo}.webp`} alt="" width={84} height={84} />
                        <div className="team__role"><span lang="fr">{t.role}</span></div>
                        <div className="team__name">{t.name}</div>
                        <p className="team__bio"><span lang="fr">{t.bio}</span></p>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 13. O PREÇO CERTO */}
          <section className="section dark" id="preco">
            <div className="wrap">
              <div className="section-head reveal" style={{ maxWidth: 820 }}>
                <span className="eyebrow"><span className="dot" /> <span lang="fr">{" Avant de choisir"}</span></span>
                <h2><span lang="fr">{"Le montant le plus élevé qui vous sera promis n'est pas forcément celui qu'un acquéreur finira par payer"}</span></h2>
                <p className="preco__quote"><span lang="fr">{"C'est l'agence qui promet. C'est l'acquéreur qui paie — et l'acquéreur n'a jamais entendu cette promesse."}</span></p>
              </div>

              <div className="preco__grid">
                <div className="preco__txt reveal">
                  <p><span lang="fr">{"Certains présentent un prix supérieur au marché pour décrocher le mandat — puis passent des mois à vous soumettre des offres nettement inférieures. Pendant ce temps, votre bien perd ce qu'il a de plus précieux : la nouveauté. Lorsque le prix finit par baisser, tout le monde l'a déjà vu trop cher."}</span></p>
                  <p><span lang="fr">{"Nous vous indiquons la valeur que les données étayent, même lorsqu'elle n'est pas celle que vous souhaiteriez entendre. "}</span><b><span lang="fr">{"Nous fixons le juste prix dès le départ, pour ne pas avoir à le réduire à la fin"}</span></b><span lang="fr">{" — c'est pourquoi nos négociations aboutissent près du prix demandé, et rapidement."}</span></p>
                </div>

                <figure className="preco__foto reveal">
                  <Image lang="fr" src="/servicos/preco-negociacao.webp" alt={"Une vendeuse déclare vouloir vendre 350 000 euros, un conseiller propose une mise en vente à 380 000 euros afin de laisser une marge de négociation, et l'acheteur répond que la banque a estimé le bien à 290 000 euros."} width={760} height={760} /><div className="preco__translation" lang="fr"><p><b>Vendeuse :</b> « Je veux vendre pour 350 000 € ».</p><p><b>Conseiller :</b> « Je propose 380 000 € pour négocier ».</p><p><b>Acheteur :</b> « La banque a estimé la maison à 290 000 € ».</p></div>
                  <figcaption><span lang="fr">{"Le prix que l'agence accepte d'annoncer n'est pas le prix que l'acheteur accepte de payer."}</span></figcaption>
                </figure>
              </div>

              <div className="preco__nums">
                {precoNums.map((n) => (
                  <article key={n.label} className="pnum reveal">
                    <div className="pnum__v"><span lang="fr">{n.value}</span></div>
                    <div className="pnum__l"><span lang="fr">{n.label}</span></div>
                    <p className="pnum__n"><span lang="fr">{n.note}</span></p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 14. FORMULÁRIO */}
          <section className="section contact" id="contacto">
            <div className="wrap">
              <div className="contact__grid">
                <div className="reveal">
                  <span className="eyebrow"><span className="dot" /> <span lang="fr">{" Contactez-nous"}</span></span>
                  <h2><span lang="fr">{"Vous voulez savoir combien vaut votre bien ?"}</span></h2>
                  <p className="lead" style={{ marginTop: 18 }}><span lang="fr">{"Laissez-nous vos coordonnées et un conseiller vous contactera pour fixer un rendez-vous d'analyse de vos attentes — sans engagement et sans frais."}</span></p>
                  <ul className="contact__list">
                    {["Étude de marché argumentée de votre bien", "Plan marketing avec des actions et des échéances définies", "Analyse de la documentation avant la mise sur le marché", "Un conseiller dédié du début jusqu'à la signature de l'acte authentique"].map((item) => (
                      <li key={item}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="m8.8 12.2 2.2 2.2 4.3-4.6" /></svg><span><span lang="fr">{item}</span></span></li>
                    ))}
                  </ul>
                  <div className="contact__direct">
                    <a href="tel:+351233408130"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1.5 1.5 0 0 1-1.7 1.5A16.5 16.5 0 0 1 3.5 5.7 1.5 1.5 0 0 1 5 4z" /></svg>233 408 130</a>
                    <a href="mailto:geral@figueirahome.pt"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m3.5 7 8.5 6 8.5-6" /></svg>geral@figueirahome.pt</a>
                    <a href="https://wa.me/351913702002" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3.5 20.5l1.4-4.3A8.5 8.5 0 1 1 20.5 11.7z" /><path d="M9 9.2c.3-.7.6-.7.9-.7h.7c.2 0 .5 0 .7.6l.7 1.7c0 .3 0 .5-.2.7l-.4.5c-.2.2-.3.4-.1.7a6 6 0 0 0 2.8 2.4c.3.1.5.1.7-.1l.6-.7c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.4.5 0 .8-.6 1.6-1.4 1.8-1.6.4-4-.7-5.6-2.3-1.5-1.6-2.4-3.4-2-4.9z" /></svg>WhatsApp · 913 702 002</a>
                  </div>
                  <p className="contact__custo"><span lang="fr">{"233 408 130 — coût d'un appel vers un opérateur fixe national."}</span><br /><span lang="fr">{"913 702 002 — coût d'un appel vers le réseau mobile national."}</span></p>
                </div>
                <div className="reveal">
                  <ServicosContactForm locale="fr" />
                </div>
              </div>
            </div>
          </section>
        </VideoLightboxProvider>
      </main>

      {/* RODAPÉ */}
      <div className="servicos-page">
      <footer className="footer">
        <div className="wrap">
          <div className="footer__top">
            <div>
              <Link href="#top" aria-label="Figueira Home"><Image className="footer__logo" src="/logo-figueirahome-2026.webp" alt="Figueira Home" width={190} height={51} style={{ height: 38, width: "auto" }} /></Link>
              <p><span lang="fr">{"Depuis 2009, nous accompagnons les propriétaires de Figueira da Foz dans la vente de leur bien — avec stratégie, technologie et transparence, du premier contact jusqu'à la signature de l'acte authentique."}</span></p>
            </div>
            <div>
              <h4><span lang="fr">{"Contacts"}</span></h4>
              <div className="footer__contact">
                <a href="tel:+351233408130">233 408 130</a>
                <a href="mailto:geral@figueirahome.pt">geral@figueirahome.pt</a>
              </div>
              <p className="footer__custo"><span lang="fr">{"Coût d'un appel vers un opérateur fixe national."}</span></p>
              <p style={{ marginTop: 14 }}><span lang="fr">{"Ondaveloz — Mediação Imobiliária, Lda."}</span><br /><span lang="fr">{"Av. Brasil 48"}</span><br /><span lang="fr">{"3080-353 Figueira da Foz"}</span></p>
            </div>
            <div>
              <h4><span lang="fr">{"Navigation"}</span></h4>
              <div className="footer__nav">
                <a href="#processo"><span lang="fr">{"Notre processus"}</span></a>
                <a href="#divulgacao"><span lang="fr">{"Diffusion"}</span></a>
                <a href="#resultados"><span lang="fr">{"Résultats concrets"}</span></a>
                <a href="#fases"><span lang="fr">{"Deux phases"}</span></a>
                <a href="#internacional"><span lang="fr">{"Présence internationale"}</span></a>
                <a href="#ia-247"><span lang="fr">{"Agent IA 24/7"}</span></a>
                <a href="#garantia"><span lang="fr">{"Notre garantie"}</span></a>
                <a href="#contacto"><span lang="fr">{"Parler à un conseiller"}</span></a>
              </div>
            </div>
          </div>
          <div className="footer__bottom">
            <span>© {new Date().getFullYear()} <span lang="fr">{" Figueira Home. Tous droits réservés."}</span></span>
            <span className="footer__ami"><span lang="fr">{"Licence AMI 7968 · IMPIC"}</span></span>
          </div>
        </div>
      </footer>
      </div>
    </>
  );
}
