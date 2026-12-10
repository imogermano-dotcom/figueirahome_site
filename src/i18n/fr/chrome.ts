// BROUILLON fr-FR (do protótipo) — rever antes de publicar.
import type { ChromeDict } from "../pt/chrome";

const chrome: ChromeDict = {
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
