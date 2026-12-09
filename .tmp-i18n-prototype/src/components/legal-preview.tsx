import { VideoFooter } from "@/components/video-footer";
import { LegalTranslatedContent } from "@/components/legal-translated-content";
import { getLegalPreview } from "@/lib/translation-legal-content";

/** Preview only. Translation artifacts are absent until produced and reviewed. */
export async function LegalPreview({ document, locale, fallback }: { document: "privacy" | "cookies"; locale: "en" | "fr"; fallback: React.ReactNode }) {
  const result = await getLegalPreview(document, locale, "v1");
  if (!result) return fallback;
  const draft = locale === "en" ? "Draft translation — review required before publication." : "Traduction provisoire — vérification requise avant publication.";
  return <><main className="legal-page bg-[var(--offwhite)] pt-28"><article className="container max-w-4xl py-14 md:py-20">{!result.reviewed && <p role="status" className="mb-8 rounded-md border border-[var(--border)] bg-white p-4">{draft}</p>}<div className="privacy-prose"><LegalTranslatedContent paragraphs={result.paragraphs} /></div></article></main><VideoFooter /></>;
}
