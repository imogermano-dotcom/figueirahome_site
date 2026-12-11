export const fixedPhone = "+351 233 408 130";
export const mobilePhone = "+351 913 702 002";

// `labels` (en/fr): textos do rodapé do dicionário (footer.fixedCost/mobileCost).
export function phoneCallCost(phone: string | null | undefined, labels = { fixedCost: "(custo de uma chamada para a rede fixa nacional)", mobileCost: "(custo de uma chamada para a rede móvel nacional)" }) {
  if (!phone) return null;
  const digits = phone.replace(/\D/g, "");
  if (digits.endsWith("233408130")) return labels.fixedCost;
  if (digits.endsWith("913702002")) return labels.mobileCost;
  return null;
}
