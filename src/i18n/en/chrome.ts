// RASCUNHO en-GB (do protótipo) — rever antes de publicar.
import type { ChromeDict } from "../pt/chrome";

const chrome: ChromeDict = {
  meta: {
    title: "Figueira Home - Real Estate Agency in Figueira da Foz",
    description: "Licensed real estate agency (AMI 7968) in Figueira da Foz: buying, selling, renting and free valuations with a local team since 2009."
  },
  fallback: {
    title: "This page is not yet available in English",
    body: "For now, this content is only available in Portuguese. Translations are being reviewed and will be published page by page.",
    link: "View the Portuguese version"
  },
  notFound: {
    title: "Page not found",
    body: "The content you requested does not exist or is no longer published.",
    cta: "View properties"
  },
  contact: {
    metaTitle: "Contact",
    metaDescription: "Contact Figueira Home to buy, sell or rent a property, or to request a free valuation.",
    title: "Contact",
    intro: "Send your enquiry to the Figueira Home team. For a free valuation, please include the location and a brief description of the property.",
    address: "Address",
    phone: "Phone",
    mobile: "Mobile",
    form: {
      name: "Name",
      phone: "Phone",
      type: "Enquiry type",
      options: ["Buy", "Sell", "Rent", "Free valuation", "Request a viewing"],
      message: "Message",
      consentBefore: "I have read the",
      privacy: "Privacy Policy (in Portuguese)",
      consentAfter: "and consent to my data being processed to respond to my enquiry.",
      send: "Send enquiry",
      success: "Your enquiry has been received. Our team will be in touch.",
      error: "The enquiry could not be sent. Please try again or contact us by phone."
    }
  },
  nav: {
    links: ["Home", "Properties", "About Us", "Sell With Us", "Careers", "Blog"],
    contact: "Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Website language"
  },
  cookies: {
    message: "We use cookies that are strictly necessary for the website to work and, with your consent, analytics and advertising cookies (Google Analytics and Meta Pixel) to understand how the website is used. You can accept or reject them at any time. Learn more in our",
    policy: "Cookie Policy",
    reject: "Reject",
    accept: "Accept",
    preferences: "Cookie preferences"
  },
  footer: {
    heading: "Would you like to sell your property at the best price?",
    description: "We offer a free valuation with no obligation. Our team puts your property in front of active buyers in the region.",
    cta: "Request a Free Valuation",
    team: "Talk to the Team",
    recruitHeading: "Ready to find out whether this path is right for you?",
    recruitDescription: "Start with the profile questionnaire. The application takes a few minutes and our team reviews each step carefully.",
    apply: "Start your application",
    process: "See the process",
    propertyTitle: "Properties",
    property: ["Apartments", "Houses", "Land", "Commercial", "Developments", "Rent"],
    companyTitle: "The Company",
    company: ["About Us", "Our Team", "Testimonials", "Blog", "Careers", "Sell My Property"],
    opportunityTitle: "The opportunity",
    opportunity: ["Profile questionnaire", "How it works", "Apply", "Recruitment privacy"],
    contact: "Contact",
    license: "AMI licence 7968",
    intro: "Your local real estate agency in Figueira da Foz. Ondaveloz - Mediação Imobiliária Lda, since 2009.",
    social: "Figueira Home on {name} (opens in a new window)",
    fixedCost: "(cost of a call to the Portuguese landline network)",
    mobileCost: "(cost of a call to the Portuguese mobile network)",
    privacy: "Privacy Policy",
    cookies: "Cookie Policy",
    complaints: "Complaints Book"
  }
};

export default chrome;
