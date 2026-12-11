import type { ConsultantDict } from "@/i18n/pt/consultant";

// Rascunho en (biografias de src/content/team-translations, branch feat/i18n-wip): rever com cada consultora.
// Sem biografia longa, usa-se a curta de about.ts.
const consultant: ConsultantDict = {
  team: "Figueira Home team",
  notFound: "Consultant not found",
  description: "{name} — {role} at Figueira Home, real estate agency in Figueira da Foz.",
  portrait: "Portrait of {name}",
  call: "Call {name}",
  email: "Email {name}",
  fallback: "Talk to Figueira Home",
  seeProperties: "See listed properties",
  emailLabel: "Email",
  propertiesEyebrow: "Listed properties",
  one: "1 property currently available.",
  many: "{n} properties currently available.",
  none: "No properties available at the moment.",
  allProperties: "See all properties",
  empty: "Published properties assigned to this team member will appear here automatically.",
  profiles: {
    "leticia-carvalho": [
      "Mother of five children, a determined woman who is passionate about people, Letícia Carvalho has built her personal and professional journey with dedication, courage and a deep sense of responsibility.",
      "With over 30 years of experience in different professional fields, where human contact has always played a fundamental role, she has learned that knowing how to listen, understand and build relationships of trust makes all the difference.",
      "Connected to Figueira da Foz and its people, she found in the real estate sector a new way to put her experience and sensitivity at the service of others. For Letícia, a home is much more than four walls: it is a place of affection, memories and new beginnings.",
      "At Figueira Home, she is committed to supporting each client with closeness, transparency and dedication, because she believes that every person has a story and every dream deserves attention.",
      "“More than selling homes, I want to help people find their place, build new stories and fulfil their dreams.”"
    ],
    "alexandra-santos": [
      "A native of Castelo Branco, it was in Figueira da Foz that she found her place and built her life. A mother of twins, she knows first-hand what it means to look for a home: a space where memories are made, the family grows in safety and every dream finds its place.",
      "Her training in Communication Design and Audiovisual Production led her to tell stories through images. Today, she embraces a new challenge as a property consultant, putting that sensitivity at the service of every client.",
      "For Alexandra, buying or selling a home is much more than a transaction: it is a decision that changes lives, marks new beginnings and makes dreams come true. That is why she supports every process with dedication, empathy and a commitment to listening and understanding.",
      "With transparency, professionalism and closeness, she helps each person find the place where they can write the next chapters of their life."
    ],
    "alexsandra-ferreira": [
      "A mother of two children and a Brazilian immigrant in Portugal, Alexsandra Ferreira started her life afresh with the aim of giving her family the very best.",
      "With eight years of sales experience in the construction equipment sector and two years in telesales, she decided to embrace the property sector as a new challenge: an area in which she can grow and support people at decisive moments.",
      "For Alexsandra, selling a property is more than a commercial process. It is often the end of one chapter and the beginning of a new path. That is why she works with transparency, honesty and total focus on the satisfaction of each client.",
      "If you are looking for a personal, professional and dedicated service, she is ready to accompany you."
    ],
    "sandra-silva": [
      "Mother of two boys, property consultant and passionate about helping people find the place where new stories begin.",
      "For Sandra, buying or selling a property is an important decision. That is why she is present at every stage, listening, understanding and finding the best solutions for each client.",
      "Her mission is to make the whole process simpler, more transparent and more reassuring, with personalised support based on trust, dedication and commitment.",
      "More than properties, she accompanies people in turning their dreams into reality."
    ]
  }
};

export default consultant;
