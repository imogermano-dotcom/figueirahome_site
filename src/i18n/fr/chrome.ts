// BROUILLON fr-FR (do protótipo) — rever antes de publicar.
import type { ChromeDict } from "../pt/chrome";

const chrome: ChromeDict = {
  meta: {
    title: "Figueira Home - Agence immobilière à Figueira da Foz",
    description: "Agence immobilière agréée (AMI 7968) à Figueira da Foz : achat, vente, location et estimation gratuite avec une équipe locale depuis 2009."
  },
  fallback: {
    title: "Cette page n’est pas encore disponible en français",
    body: "Pour l’instant, ce contenu n’est disponible qu’en portugais. Les traductions sont en cours de relecture et seront publiées page par page.",
    link: "Voir la version portugaise"
  },
  notFound: {
    title: "Page introuvable",
    body: "Le contenu demandé n’existe pas ou n’est plus publié.",
    cta: "Voir les biens"
  },
  contact: {
    metaTitle: "Contact",
    metaDescription: "Contactez Figueira Home pour acheter, vendre ou louer un bien, ou pour demander une estimation gratuite.",
    title: "Contact",
    intro: "Envoyez votre demande à l’équipe Figueira Home. Pour une estimation gratuite, indiquez l’emplacement et une brève description du bien.",
    address: "Adresse",
    phone: "Téléphone",
    mobile: "Portable",
    form: {
      name: "Nom",
      phone: "Téléphone",
      type: "Type de demande",
      options: ["Acheter", "Vendre", "Louer", "Estimation gratuite", "Demande de visite"],
      message: "Message",
      consentBefore: "J’ai lu la",
      privacy: "politique de confidentialité (en portugais)",
      consentAfter: "et j’autorise le traitement de mes données pour répondre à ma demande.",
      send: "Envoyer la demande",
      success: "Votre demande a bien été reçue. Notre équipe vous contactera.",
      error: "L’envoi a échoué. Veuillez réessayer ou nous contacter par téléphone."
    }
  },
  nav: {
    links: ["Accueil", "Biens", "Qui sommes-nous", "Vendre avec nous", "Recrutement", "Blog"],
    contact: "Contact",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    language: "Langue du site"
  },
  cookies: {
    message: "Nous utilisons des cookies strictement nécessaires au fonctionnement du site et, avec votre consentement, des cookies d’analyse et de publicité (Google Analytics et Meta Pixel) pour comprendre son utilisation. Vous pouvez les accepter ou les refuser à tout moment. Pour en savoir plus, consultez notre",
    policy: "politique de cookies",
    reject: "Refuser",
    accept: "Accepter",
    preferences: "Préférences des cookies"
  },
  footer: {
    heading: "Vous souhaitez vendre votre bien au meilleur prix ?",
    description: "Nous réalisons une estimation gratuite et sans engagement. Notre équipe présente votre bien aux acheteurs actifs dans la région.",
    cta: "Demander une estimation gratuite",
    team: "Parler à l’équipe",
    recruitHeading: "Prêt à découvrir si cette voie vous convient ?",
    recruitDescription: "Commencez par le questionnaire de profil. La candidature prend quelques minutes et notre équipe examine chaque étape avec attention.",
    apply: "Commencer ma candidature",
    process: "Voir le processus",
    propertyTitle: "Biens",
    property: ["Appartements", "Maisons", "Terrains", "Locaux commerciaux", "Programmes immobiliers", "Louer"],
    companyTitle: "L’entreprise",
    company: ["Qui sommes-nous", "Notre équipe", "Témoignages", "Blog", "Recrutement", "Vendre mon bien"],
    opportunityTitle: "L’opportunité",
    opportunity: ["Questionnaire de profil", "Comment ça marche", "Postuler", "Confidentialité du recrutement"],
    contact: "Contact",
    license: "Licence AMI 7968",
    intro: "Votre agence immobilière de référence à Figueira da Foz. Ondaveloz - Mediação Imobiliária Lda, depuis 2009.",
    social: "{name} de Figueira Home (ouvre une nouvelle fenêtre)",
    fixedCost: "(coût d’un appel vers le réseau fixe portugais)",
    mobileCost: "(coût d’un appel vers le réseau mobile portugais)",
    privacy: "Politique de confidentialité",
    cookies: "Politique de cookies",
    complaints: "Livre des réclamations"
  }
};

export default chrome;
