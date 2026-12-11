// BROUILLON fr-FR (du prototype et de src/content/site-translations/home-*) — à relire avant publication.
import type { HomeDict } from "../pt/home";

const home: HomeDict = {
  hero: {
    title: "Votre agence immobilière de référence à",
    subtitle: "Achetez, vendez ou louez votre bien avec une équipe locale spécialisée, présente dans la région depuis 2009. Transparence et résultats à chaque transaction.",
    properties: "Voir les biens",
    valuation: "Estimation gratuite",
    proof: [
      ["Expérience locale", "Nous connaissons le marché et la région comme personne."],
      ["Marketing d'excellence", "Nous valorisons votre bien avec des stratégies efficaces."],
      ["Accompagnement complet", "Nous sommes à vos côtés à chaque étape."],
      ["Résultats éprouvés", "Des résultats concrets et des clients satisfaits."]
    ],
    videos: "Vidéos des biens Figueira Home",
    work: "Découvrez notre travail",
    videoIntro: "Courtes vidéos de nos biens et projets.",
    video: "Vidéo",
    play: "Lire la vidéo de",
    open: "Ouvrir la page du bien",
    select: "Sélectionner la vidéo de"
  },
  featured: {
    title: ["Biens", "en vedette"],
    intro: "Une sélection des biens publiés : les biens en vedette apparaissent en premier, du plus récent au plus ancien, suivis des autres biens les plus récents.",
    viewAll: "Voir tous les biens",
    card: "Voir"
  },
  quickSearch: {
    reference: "Référence",
    example: "Ex. : FH-123",
    heading: "Recherche rapide",
    transaction: "Transaction",
    transactions: ["Acheter", "Louer", "Cession de commerce"],
    location: "Localisation",
    anyLocation: "Toute zone",
    type: "Type",
    types: ["Tout type", "Appartement", "Maison", "Terrain", "Local commercial"],
    price: "Prix maximum",
    prices: ["Sans limite", "100 000 EUR", "200 000 EUR", "300 000 EUR", "500 000 EUR"],
    bedrooms: "Chambres min.",
    noMinimum: "Sans minimum",
    search: "Rechercher"
  },
  about: {
    title: "Qui sommes-nous",
    body: [
      "Figueira Home a vu le jour en 2009 avec l'objectif de faire la différence sur le marché immobilier local. Nous misons sur des méthodes de travail innovantes, une technologie numérique avancée et une approche transparente.",
      "Nous sommes une équipe locale, agréée par l'IMPIC (AMI 7968), qui connaît chaque quartier, chaque rue et chaque secteur de Figueira da Foz."
    ],
    stats: ["Familles satisfaites", "Années d'expérience", "Transactions"],
    mapAlt: "Carte de Figueira da Foz avec une maison, un drone et une visite virtuelle"
  },
  features: {
    title: "Vendre, ce n'est pas seulement mettre un bien en vente",
    intro: "Technologie, transparence et engagement total dans votre projet immobilier.",
    items: [
      ["Photographie professionnelle", "Photos et vidéos de haute qualité, incluant des prises de vues aériennes par drone."],
      ["Estimation de marché", "Analyse rigoureuse de la valeur réelle de votre bien, fondée sur le marché local actuel."],
      ["Marketing digital", "Présence sur les portails immobiliers, Google Ads, les réseaux sociaux et l'e-mailing."],
      ["Gestion documentaire", "Nous nous occupons de la documentation et de la préparation de l'acte de vente."]
    ]
  },
  services: [
    ["Acheter un bien", "Plus de 78 biens à Figueira da Foz. Appartements, maisons, terrains et locaux commerciaux.", "Découvrir les biens"],
    ["Vendre votre bien", "Estimation gratuite, photographie professionnelle, drone et marketing digital avancé.", "En savoir plus"],
    ["Louer ou céder un fonds de commerce", "Médiation de locations et de cessions de fonds de commerce. Procédure simple, documentée et rapide.", "Voir les biens disponibles"]
  ],
  team: {
    title: "Notre équipe",
    portrait: "Portrait de",
    roles: { "Sócia e Gerente": "Associée et gérante", "Diretor Comercial": "Directeur commercial", "Consultora": "Conseillère immobilière", "Audiovisual": "Audiovisuel" }
  },
  testimonials: {
    title: "Ce que disent nos clients",
    stars: "5 étoiles",
    items: [
      ["Vendeuse - Mars 2025", "L'équipe de Figueira Home a été exceptionnelle. Nous avons vendu l'appartement en moins de 3 semaines."],
      ["Acheteur - Janvier 2025", "Nous avons trouvé la maison de nos rêves à Quiaios. La démarche s'est déroulée en toute sérénité."],
      ["Vendeuse - Novembre 2024", "Les photos par drone de mon bien étaient impressionnantes. Des professionnels d'excellence."]
    ]
  }
};

export default home;
