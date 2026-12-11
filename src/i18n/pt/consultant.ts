// /consultores/[slug]. {name}, {role} e {n} são substituídos no componente.
// Em pt as biografias vêm de src/lib/team.ts (profile_bio ou bio); en/fr trazem-nas em `profiles`.
const consultant = {
  team: "Equipa Figueira Home",
  notFound: "Consultor não encontrado",
  description: "{name} — {role} na Figueira Home, imobiliária na Figueira da Foz.",
  portrait: "Retrato de {name}",
  call: "Ligar a {name}",
  email: "Enviar email a {name}",
  fallback: "Falar com a Figueira Home",
  seeProperties: "Ver imóveis associados",
  emailLabel: "Email",
  propertiesEyebrow: "Imóveis associados",
  one: "1 imóvel atualmente disponível.",
  many: "{n} imóveis atualmente disponíveis.",
  none: "Sem imóveis disponíveis neste momento.",
  allProperties: "Ver todos os imóveis",
  empty: "Os imóveis publicados atribuídos a este elemento da equipa aparecerão aqui automaticamente.",
  profiles: {} as Record<string, string[]>
};

export type ConsultantDict = typeof consultant;
export default consultant;
