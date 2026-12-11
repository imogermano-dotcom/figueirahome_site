// RASCUNHO en-GB (do protótipo e de src/content/site-translations/home-*) — rever antes de publicar.
import type { HomeDict } from "../pt/home";

const home: HomeDict = {
  hero: {
    title: "Your trusted real estate agency in",
    subtitle: "Buy, sell or rent your property with a specialist local team, present in the region since 2009. Transparency and results in every transaction.",
    properties: "View properties",
    valuation: "Free valuation",
    proof: [
      ["Local Experience", "We know the local market and the region inside out."],
      ["Excellent Marketing", "We promote your property with effective strategies."],
      ["Full Support", "We are with you at every stage of the process."],
      ["Proven Results", "Focused on real results and satisfied clients."]
    ],
    videos: "Figueira Home property videos",
    work: "See our work",
    videoIntro: "Short videos of our properties and projects.",
    video: "Video",
    play: "Play video of",
    open: "Open property page for",
    select: "Select video of"
  },
  featured: {
    title: ["Featured", "Properties"],
    intro: "A selection of published properties: featured listings appear first, from most recent to oldest, followed by the remaining most recent properties.",
    viewAll: "View All Properties",
    card: "View"
  },
  quickSearch: {
    reference: "Reference",
    example: "E.g. FH-123",
    heading: "Quick Search",
    transaction: "Transaction",
    transactions: ["Buy", "Rent", "Business transfer"],
    location: "Location",
    anyLocation: "Any area",
    type: "Type",
    types: ["Any type", "Apartment", "House", "Land", "Commercial"],
    price: "Maximum price",
    prices: ["No limit", "100,000 EUR", "200,000 EUR", "300,000 EUR", "500,000 EUR"],
    bedrooms: "Min. bedrooms",
    noMinimum: "No minimum",
    search: "Search"
  },
  about: {
    title: "Who We Are",
    body: [
      "Figueira Home was founded in 2009 with the aim of making a difference in the local property market. We are committed to innovative working methods, advanced digital technology and a transparent approach.",
      "We are a local team, licensed by IMPIC (AMI 7968), with knowledge of every area, street and neighbourhood of Figueira da Foz."
    ],
    stats: ["Satisfied families", "Years of experience", "Transactions"],
    mapAlt: "Map of Figueira da Foz with a house, a drone and a virtual tour"
  },
  features: {
    title: "It's not just about putting your home on the market",
    intro: "Technology, transparency and total dedication to your property journey.",
    items: [
      ["Professional Photography", "High-quality photo and video, including drone footage for aerial shots."],
      ["Market Valuation", "Rigorous analysis of the true value of your property based on the current local market."],
      ["Digital Marketing", "Presence on property portals, Google Ads, social media and email marketing."],
      ["Document Management", "We handle the paperwork and preparation for completion (escritura)."]
    ]
  },
  services: [
    ["Buy a Property", "Over 78 properties in Figueira da Foz. Apartments, houses, plots and commercial premises.", "Explore Properties"],
    ["Sell Your Property", "Free valuation, professional photography, drone and advanced digital marketing.", "Learn More"],
    ["Let or Transfer a Business", "Brokerage for lettings and business transfers. A simple, documented and swift process.", "View Available Listings"]
  ],
  team: {
    title: "Our Team",
    portrait: "Portrait of",
    roles: { "Sócia e Gerente": "Partner and Managing Director", "Diretor Comercial": "Sales Director", "Consultora": "Property Consultant", "Audiovisual": "Audiovisual" }
  },
  testimonials: {
    title: "What our clients say",
    stars: "5 stars",
    items: [
      ["Seller - March 2025", "The Figueira Home team was exceptional. We sold the apartment in under 3 weeks."],
      ["Buyer - January 2025", "We found our dream home in Quiaios. The process was very smooth."],
      ["Seller - November 2024", "The drone photos of my property were impressive. True professionals."]
    ]
  }
};

export default home;
