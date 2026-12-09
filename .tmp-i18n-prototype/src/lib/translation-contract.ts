/** Shared, side-effect-free rules for stored translations. No API calls here. */
export const translationLocales = ["en", "fr"] as const;
export type TranslationLocale = (typeof translationLocales)[number];

export type TranslationSegment = { id: string; text: string };

export type StoredTranslation = {
  locale: TranslationLocale;
  sourceHash: string;
  glossaryVersion: string;
  segments: TranslationSegment[];
};

export function isTranslationLocale(value: string): value is TranslationLocale {
  return translationLocales.some((locale) => locale === value);
}

/** Hash both the text and its structure, with an explicitly versioned glossary. */
export async function translationSourceHash(
  segments: readonly TranslationSegment[],
  glossaryVersion: string,
): Promise<string> {
  if (!glossaryVersion.trim() || !validSegments(segments)) {
    throw new Error("Invalid translation source");
  }
  const payload = JSON.stringify({ version: 1, glossaryVersion, segments: segments.map(({ id, text }) => [id, text]) });
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(payload));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function validSegments(segments: readonly TranslationSegment[]): boolean {
  if (!segments.length) return false;
  const ids = new Set<string>();
  return segments.every(({ id, text }) => {
    if (typeof id !== "string" || !id.trim() || ids.has(id) || typeof text !== "string" || !text.trim()) return false;
    ids.add(id);
    return true;
  });
}

/** Reject malformed, truncated or structurally different model output. */
export function validateTranslationOutput(
  source: readonly TranslationSegment[],
  output: unknown,
  stopReason: string | null,
): TranslationSegment[] | null {
  if (stopReason !== "end_turn" || !validSegments(source) || !Array.isArray(output) || output.length !== source.length) return null;
  const validated: TranslationSegment[] = [];
  for (let index = 0; index < source.length; index++) {
    const item: unknown = output[index];
    if (!item || typeof item !== "object" || Array.isArray(item)) return null;
    const record = item as Record<string, unknown>;
    if (record.id !== source[index].id || typeof record.text !== "string" || !record.text.trim()) return null;
    // Paragraphs are stored separately; do not silently introduce new ones.
    if (!source[index].text.includes("\n\n") && /\n\s*\n/.test(record.text)) return null;
    validated.push({ id: record.id as string, text: record.text });
  }
  return validated;
}

/** A stale or incomplete translation must never replace current Portuguese text. */
export async function currentTranslation(
  source: readonly TranslationSegment[],
  locale: TranslationLocale,
  glossaryVersion: string,
  stored: StoredTranslation | null,
): Promise<TranslationSegment[] | null> {
  if (!stored || stored.locale !== locale || stored.glossaryVersion !== glossaryVersion) return null;
  if (stored.sourceHash !== await translationSourceHash(source, glossaryVersion)) return null;
  return validateTranslationOutput(source, stored.segments, "end_turn");
}
