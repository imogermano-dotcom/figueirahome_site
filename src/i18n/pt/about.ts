// Textos de /quem-somos. Português = fonte; en/fr têm de ter a mesma forma.
// Ícones, imagens e ligações ficam em src/components/about-page.tsx. Cargos e "Retrato de" vêm de home.ts (team).
const about = {
  metaTitle: "Quem Somos",
  metaDescription: "Conheça a Figueira Home, imobiliária local na Figueira da Foz, licenciada com AMI 7968.",
  heroAlt: "Espaço de trabalho da Figueira Home com vista para a costa",
  eyebrow: "Figueira da Foz desde 2009",
  title: "Uma casa é mais do que um negócio.",
  intro: "É uma decisão de vida. A Figueira Home junta experiência local, método e proximidade para tornar cada transação mais segura e mais simples.",
  story: {
    eyebrow: "A nossa história",
    title: "Imobiliária local, com visão atual.",
    body: [
      "A Figueira Home nasceu em 2009 para fazer a diferença no mercado imobiliário da região. Somos uma equipa local, licenciada pelo IMPIC com AMI 7968, que trabalha a compra, venda, arrendamento e avaliação de imóveis com acompanhamento próximo.",
      "Aliamos relações de confiança a ferramentas atuais de apresentação e divulgação. O objetivo é simples: dar a cada cliente informação clara, exposição eficaz e apoio real em cada decisão."
    ],
    facts: ["Ano de fundação", "Licença de mediação imobiliária", "Conhecimento de mercado local"]
  },
  method: {
    eyebrow: "Como trabalhamos",
    title: "Cada imóvel merece uma estratégia à medida.",
    principles: [
      ["Conhecimento local", "Conhecemos a Figueira da Foz para lá dos mapas: as zonas, os ritmos e o valor de cada localização."],
      ["Apresentação que valoriza", "Fotografia, vídeo, drone e comunicação digital colocados ao serviço de cada imóvel."],
      ["Relações transparentes", "Explicamos cada decisão, acompanhamos cada etapa e mantemos o processo claro do início ao fim."],
      ["Rigor no processo", "Tratamos cada negócio com preparação, acompanhamento documental e foco no resultado certo."]
    ]
  },
  team: {
    eyebrow: "As pessoas",
    title: "Uma equipa que conhece o seu próximo passo.",
    contact: "Falar connosco",
    // id do consultor (src/lib/team.ts) → bio; sem entrada aparece a bio portuguesa.
    bios: {} as Record<string, string>
  },
  cta: {
    eyebrow: "Vamos conversar",
    title: "Procura uma equipa para o acompanhar?",
    button: "Entrar em contacto"
  }
};

export type AboutDict = typeof about;
export default about;
