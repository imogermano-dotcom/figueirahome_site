import english from "@/content/site-translations/quem-somos-en.json";
import french from "@/content/site-translations/quem-somos-fr.json";

/** Preview only: build checks source identity and all output remains unreviewed. */
export function getAboutCopy(locale: "pt" | "en" | "fr") {
  if (locale === "pt") return (text:string) => text;
  const draft = locale === "en" ? english : french;
  const bySource = new Map(draft.source.map((item,index) => [item.text, draft.segments[index]?.text]));
  return (text:string) => bySource.get(text) || text;
}
