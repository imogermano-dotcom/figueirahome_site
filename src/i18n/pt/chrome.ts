// Textos partilhados (menu, rodapé, cookies). Português = fonte; en/fr têm de ter a mesma forma.
// As ligações (hrefs) ficam nos componentes; as listas aqui seguem a mesma ordem.
const chrome = {
  meta: {
    title: "Figueira Home - Imobiliária na Figueira da Foz",
    description: "Imobiliária licenciada AMI 7968 em Figueira da Foz. Compra, venda, arrendamento e avaliação gratuita com equipa local desde 2009."
  },
  fallback: {
    title: "Página ainda não traduzida",
    body: "Este conteúdo está, por agora, disponível apenas em português.",
    link: "Ver a versão portuguesa"
  },
  notFound: {
    title: "Página não encontrada",
    body: "O conteúdo pedido não existe ou deixou de estar publicado.",
    cta: "Ver imóveis"
  },
  contact: {
    metaTitle: "Contacto",
    metaDescription: "Contacte a Figueira Home para comprar, vender, arrendar ou pedir avaliação gratuita.",
    title: "Contacto",
    intro: "Envie o seu pedido para a equipa Figueira Home. Para avaliação gratuita, inclua a localização e uma breve descrição do imóvel.",
    address: "Morada",
    phone: "Telefone",
    mobile: "Telemóvel",
    form: {
      name: "Nome",
      phone: "Telefone",
      type: "Tipo de pedido",
      options: ["Comprar", "Vender", "Arrendar", "Avaliação gratuita", "Pedido de visita"],
      message: "Mensagem",
      consentBefore: "Li a",
      privacy: "Política de Privacidade",
      consentAfter: "e autorizo o tratamento dos meus dados para responder ao meu pedido.",
      send: "Enviar pedido",
      success: "Pedido recebido. A equipa entrará em contacto.",
      error: "Não foi possível enviar. Tente novamente ou contacte por telefone."
    }
  },
  nav: {
    links: ["Home", "Imóveis", "Quem Somos", "Quero Vender", "Recrutamento", "Blog"],
    contact: "Contacto",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    language: "Idioma do site"
  },
  cookies: {
    message: "Utilizamos cookies estritamente necessários ao funcionamento do site e, com o seu consentimento, cookies analíticos e de publicidade (Google Analytics e Meta Pixel) para perceber como o site é utilizado. Pode aceitar ou rejeitar a qualquer momento — saiba mais na",
    policy: "Política de Cookies",
    reject: "Rejeitar",
    accept: "Aceitar",
    preferences: "Preferências de Cookies"
  },
  footer: {
    heading: "Quer vender o seu imóvel ao melhor preço?",
    description: "Fazemos uma avaliação gratuita e sem compromisso. A nossa equipa coloca o seu imóvel à frente de compradores ativos na região.",
    cta: "Pedir Avaliação Gratuita",
    team: "Falar com a Equipa",
    recruitHeading: "Pronto para perceber se este caminho é para si?",
    recruitDescription: "Comece pelo questionário de perfil. A candidatura demora poucos minutos e a nossa equipa analisa cada passo com atenção.",
    apply: "Começar candidatura",
    process: "Ver o processo",
    propertyTitle: "Imóveis",
    property: ["Apartamentos", "Moradias", "Terrenos", "Comercial", "Empreendimentos", "Arrendar"],
    companyTitle: "A Empresa",
    company: ["Quem Somos", "A Nossa Equipa", "Testemunhos", "Blog", "Recrutamento", "Vender o Meu Imóvel"],
    opportunityTitle: "A oportunidade",
    opportunity: ["Questionário de perfil", "Como funciona", "Candidatar-me", "Privacidade no recrutamento"],
    contact: "Contacto",
    license: "Licença AMI 7968",
    intro: "A sua imobiliária de referência na Figueira da Foz. Ondaveloz - Mediação Imobiliária Lda, desde 2009.",
    social: "{name} da Figueira Home (abre numa nova janela)",
    fixedCost: "(custo de uma chamada para a rede fixa nacional)",
    mobileCost: "(custo de uma chamada para a rede móvel nacional)",
    privacy: "Política de Privacidade",
    cookies: "Política de Cookies",
    complaints: "Livro de Reclamações"
  }
};

export type ChromeDict = typeof chrome;
export default chrome;
