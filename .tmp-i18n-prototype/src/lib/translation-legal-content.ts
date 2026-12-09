import "server-only";
import type { TranslationLocale } from "./translation-contract";
import { reconstructLegalTranslation, type LegalCandidate, type LegalNode, type LegalSource } from "./translation-legal-generator";

type DocumentName = LegalSource["document"];
type LegalSnapshot = LegalSource & { nodes: LegalNode[] };
type PreviewTranslation = { reviewed: boolean; candidate: LegalCandidate };

/** Explicit imports keep each small legal artifact lazy, outside the shared
 * Worker startup path. A missing or malformed artifact falls back to PT.
 */
async function loadSource(document: DocumentName): Promise<LegalSnapshot> {
  const loaded = document === "privacy"
    ? await import("@/content/legal/sources/privacy.json")
    : await import("@/content/legal/sources/cookies.json");
  return loaded.default as LegalSnapshot;
}

async function loadArtifact(document: DocumentName, locale: TranslationLocale): Promise<unknown> {
  if (document === "privacy" && locale === "en") return (await import("@/content/legal/translations/privacy-en.json")).default;
  if (document === "privacy" && locale === "fr") return (await import("@/content/legal/translations/privacy-fr.json")).default;
  if (document === "cookies" && locale === "en") return (await import("@/content/legal/translations/cookies-en.json")).default;
  return (await import("@/content/legal/translations/cookies-fr.json")).default;
}

function parseArtifact(value: unknown): PreviewTranslation | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const record = value as Record<string, unknown>;
  if (record.status !== "candidate" || typeof record.reviewed !== "boolean" || !record.candidate || typeof record.candidate !== "object" || Array.isArray(record.candidate)) return null;
  const candidate = record.candidate as Record<string, unknown>;
  if (candidate.kind !== "complete" || (candidate.document !== "privacy" && candidate.document !== "cookies") ||
      (candidate.locale !== "en" && candidate.locale !== "fr") || typeof candidate.sourceHash !== "string" ||
      typeof candidate.textHash !== "string" || typeof candidate.glossaryVersion !== "string" || !Array.isArray(candidate.segments) ||
      !candidate.segments.every((item: unknown) => item && typeof item === "object" && !Array.isArray(item) &&
        typeof (item as Record<string, unknown>).id === "string" && typeof (item as Record<string, unknown>).text === "string")) return null;
  return { reviewed: record.reviewed, candidate: candidate as LegalCandidate };
}

/** Preview-only: the caller must visibly label unreviewed text and prevent its
 * publication. The caller must run the source snapshot check before building.
 */
export async function getLegalPreview(document: DocumentName, locale: TranslationLocale, glossaryVersion: string) {
  const [source, raw] = await Promise.all([loadSource(document), loadArtifact(document, locale)]);
  const artifact = parseArtifact(raw);
  if (!artifact) return null;
  const paragraphs = await reconstructLegalTranslation(source, artifact.candidate, locale, glossaryVersion);
  return paragraphs ? { paragraphs, reviewed: artifact.reviewed } : null;
}
