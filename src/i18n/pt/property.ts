// /imoveis e /imoveis/[slug]. Títulos, descrições, tipos e zonas vêm do eGO e ficam sempre em português.
const property = {
  listTitle: "Imóveis",
  listDescription: "Imóveis publicados da Figueira Home na Figueira da Foz, com filtros por negócio, tipo, localização, preço, quartos e área em m².",
  intro: "Lista dinâmica de imóveis publicados. Imóveis não publicados nunca aparecem nesta página.",
  results: "resultado(s)",
  empty: "Não existem imóveis publicados para os filtros selecionados.",
  // Só en/fr: aviso de que os dados do imóvel estão em português.
  dataNotice: "",
  notFound: "Imóvel não encontrado",
  in: "em",
  reference: "Referência",
  bedrooms: "Quartos",
  bathrooms: "WC",
  area: "Área",
  status: "Estado",
  energy: "Certificado energético",
  garage: "Garagem",
  balcony: "Varanda",
  yes: "Sim",
  description: "Descrição",
  docs: "Documentação do imóvel",
  plans: "Plantas do imóvel",
  video: "Vídeo do imóvel",
  virtualTour: "Visita virtual",
  location: "Localização aproximada",
  mapTitle: "Mapa aproximado de",
  mapNote: "O mapa indica apenas a zona aproximada do imóvel.",
  contact: "Contactar sobre este imóvel",
  agent: "Agente responsável",
  companyContact: "Contacto Figueira Home",
  similar: "Imóveis semelhantes",
  loading: "A carregar imóvel…",
  loadingText: "A obter os detalhes do imóvel.",
  missingText: "O conteúdo pedido não existe ou deixou de estar publicado.",
  // Valores do eGO (disponibilidade, papel do agente) traduzidos quando conhecidos.
  statuses: {} as Record<string, string>,
  agentRoles: {} as Record<string, string>,
  gallery: {
    photos: "Galeria de imagens",
    plans: "Galeria de plantas",
    photo: "fotografia",
    plan: "planta",
    photoTitle: "Fotografia",
    planTitle: "Planta",
    enlarge: "Ampliar",
    select: "Selecionar",
    view: "Ver",
    of: "de",
    openPdf: "Abrir planta em PDF",
    close: "Fechar fotografia",
    previous: "Fotografia anterior",
    next: "Fotografia seguinte",
    videoTitle: "Vídeo",
    noVideo: "O seu navegador não suporta vídeo HTML5."
  }
};

export type PropertyDict = typeof property;
export type GalleryDict = PropertyDict["gallery"];
export default property;
