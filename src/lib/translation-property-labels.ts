import type { SiteLocale } from "./translation-routing";

const types:Record<string,Record<"en"|"fr",string>> = {
  apartamento:{ en:"Apartment", fr:"Appartement" },
  moradia:{ en:"House", fr:"Maison" },
  terreno:{ en:"Land", fr:"Terrain" },
  comercial:{ en:"Commercial property", fr:"Bien commercial" },
  imóvel:{ en:"Property", fr:"Bien immobilier" },
};
const statuses:Record<string,Record<"en"|"fr",string>> = {
  disponível:{ en:"Available", fr:"Disponible" },
  "em destaque":{ en:"Featured", fr:"À la une" },
};

/** Translate only known labels; retain an unknown current source verbatim. */
export function localizedPropertyType(value:string, locale:SiteLocale) {
  if (locale === "pt") return { text:value, translated:false };
  const match = /^(apartamento|moradia|terreno|comercial|imóvel)(?=\s|$)/i.exec(value);
  const label = match && types[match[1].toLocaleLowerCase("pt-PT")]?.[locale];
  return label ? { text:label + value.slice(match![0].length), translated:true } : { text:value, translated:false };
}

export function localizedPropertyStatus(value:string, locale:SiteLocale) {
  if (locale === "pt") return { text:value, translated:false };
  const label = statuses[value.trim().toLocaleLowerCase("pt-PT")]?.[locale];
  return label ? { text:label, translated:true } : { text:value, translated:false };
}
