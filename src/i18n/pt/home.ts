// Textos da página inicial. Português = fonte; en/fr têm de ter a mesma forma.
// Ícones, imagens e ligações ficam em src/components/home-page.tsx; as listas seguem a mesma ordem.
import { quickSearchPt } from "@/components/quick-search";

const home = {
  hero: {
    title: "A sua imobiliária de referência na",
    subtitle: "Compre, venda ou arrende o seu imóvel com uma equipa local especializada, presente na região desde 2009. Transparência e resultados em cada transação.",
    properties: "Ver imóveis",
    valuation: "Avaliação gratuita",
    proof: [
      ["Experiência Local", "Conhecemos o mercado e a região como ninguém."],
      ["Marketing de Excelência", "Promovemos o seu imóvel com estratégias eficazes."],
      ["Acompanhamento Total", "Estamos consigo em todas as etapas do processo."],
      ["Resultados Comprovados", "Focados em resultados reais e clientes satisfeitos."]
    ],
    videos: "Vídeos de imóveis Figueira Home",
    work: "Veja o nosso trabalho",
    videoIntro: "Vídeos curtos dos nossos imóveis e projetos.",
    video: "Vídeo",
    play: "Reproduzir vídeo de",
    open: "Abrir página do imóvel",
    select: "Selecionar vídeo de"
  },
  featured: {
    title: ["Imóveis", "em Destaque"],
    intro: "Uma seleção dos imóveis publicados: os destaques surgem primeiro, do mais recente para o mais antigo, seguidos dos restantes imóveis mais recentes.",
    viewAll: "Ver Todos os Imóveis",
    card: "Ver"
  },
  quickSearch: quickSearchPt,
  about: {
    title: "Quem Somos",
    body: [
      "A Figueira Home nasceu em 2009 com o objetivo de fazer a diferença no mercado imobiliário local. Apostamos em métodos de trabalho inovadores, tecnologia digital avançada e numa abordagem transparente.",
      "Somos uma equipa local, licenciada pela IMPIC (AMI 7968), com conhecimento de cada zona, rua e bairro da Figueira da Foz."
    ],
    stats: ["Famílias satisfeitas", "Anos de experiência", "Transações"],
    mapAlt: "Mapa da Figueira da Foz com uma casa, drone e visita virtual"
  },
  features: {
    title: "Não é só pôr a casa à venda",
    intro: "Tecnologia, transparência e dedicação total ao seu processo imobiliário.",
    items: [
      ["Fotografia Profissional", "Foto e vídeo de alta qualidade, incluindo filmagem com drone para captação aérea."],
      ["Avaliação de Mercado", "Análise rigorosa do valor real do seu imóvel com base no mercado local atual."],
      ["Marketing Digital", "Presença em portais imobiliários, Google Ads, redes sociais e email marketing."],
      ["Gestão Documental", "Tratamos da documentação e preparação para escritura."]
    ]
  },
  services: [
    ["Comprar Imóvel", "Mais de 78 imóveis na Figueira da Foz. Apartamentos, moradias, terrenos e comercial.", "Explorar Imóveis"],
    ["Vender o Seu Imóvel", "Avaliação gratuita, fotografia profissional, drone e marketing digital avançado.", "Saber Mais"],
    ["Arrendar ou Trespassar", "Mediação de arrendamentos e trespasses. Processo simples, documentado e rápido.", "Ver Disponíveis"]
  ],
  team: {
    title: "A Nossa Equipa",
    portrait: "Retrato de",
    // Cargo em português (src/lib/team.ts) → texto mostrado; cargo sem entrada aparece em português.
    roles: {} as Record<string, string>
  },
  testimonials: {
    title: "O que dizem os nossos clientes",
    stars: "5 estrelas",
    items: [
      ["Vendedora - Março 2025", "A equipa da Figueira Home foi excecional. Vendemos o apartamento em menos de 3 semanas."],
      ["Comprador - Janeiro 2025", "Encontramos a casa dos nossos sonhos em Quiaios. O processo foi muito tranquilo."],
      ["Vendedora - Novembro 2024", "As fotos com drone do meu imóvel foram impressionantes. Profissionais de excelência."]
    ]
  }
};

export type HomeDict = typeof home;
export default home;
