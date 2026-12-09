import "server-only";
import { z } from "zod";
import { getSupabaseServiceClient } from "./supabase";
import { applyPropertyTranslation, propertyTranslationSegments, type PropertyTranslationResult } from "./translation-property";
import { translationSourceHash, type TranslationLocale } from "./translation-contract";
import type { Property } from "./types";

const storedSchema = z.object({
  property_ref: z.string().min(1),
  locale: z.enum(["en", "fr"]),
  source_hash: z.string().regex(/^[0-9a-f]{64}$/),
  glossary_version: z.string().min(1),
  segments: z.array(z.object({ id: z.string(), text: z.string() })),
  review_required: z.boolean(),
});

/** A failed read, malformed row or outdated translation returns the current
 * Portuguese text, which the caller must accompany with a localized notice.
 */
export async function getLocalizedProperty(
  property: Property,
  locale: TranslationLocale,
  glossaryVersion: string,
): Promise<PropertyTranslationResult | null> {
  return (await getLocalizedProperties([property], locale, glossaryVersion))[0];
}

/** Read in bounded batches rather than issuing one query per card. */
export async function getLocalizedProperties(
  properties: readonly Property[],
  locale: TranslationLocale,
  glossaryVersion: string,
): Promise<(PropertyTranslationResult | null)[]> {
  const fallback = () => properties.map((property) => property.published ? { property, translated: false } : null);
  const published = properties.filter((property) => property.published);
  if (!published.length) return fallback();
  // The shared helper falls back to anon in other flows; do not use that fallback
  // for this backend-only table.
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) return fallback();
  const client = getSupabaseServiceClient();
  if (!client) return fallback();
  const hashes = await Promise.all(published.map(async (property) => {
    try { return await translationSourceHash(propertyTranslationSegments(property), glossaryVersion); }
    catch { return null; }
  }));
  const rows = new Map<string, z.infer<typeof storedSchema>>();
  for (let index = 0; index < published.length; index += 50) {
    const group = published.slice(index, index + 50);
    const groupHashes = hashes.slice(index, index + 50).filter((hash): hash is string => hash !== null);
    if (!groupHashes.length) continue;
    try {
      const { data, error } = await client.from("property_translations")
        .select("property_ref,locale,source_hash,glossary_version,segments,review_required")
        .eq("locale", locale)
        .eq("glossary_version", glossaryVersion)
        .in("property_ref", [...new Set(group.map((property) => property.id))])
        .in("source_hash", [...new Set(groupHashes)]);
      if (error || !data) continue;
      for (const item of data) {
        const row = storedSchema.safeParse(item);
        if (row.success) rows.set(JSON.stringify([row.data.property_ref, row.data.source_hash]), row.data);
      }
    } catch { /* Return current Portuguese for this group. */ }
  }
  const hashByProperty = new Map(published.map((property, index) => [property, hashes[index]]));
  return Promise.all(properties.map(async (property) => {
    if (!property.published) return null;
    const hash = hashByProperty.get(property);
    if (!hash) return { property, translated: false };
    const row = rows.get(JSON.stringify([property.id, hash]));
    return applyPropertyTranslation(property, locale, glossaryVersion, row && !row.review_required ? {
      locale: row.locale,
      sourceHash: row.source_hash,
      glossaryVersion: row.glossary_version,
      segments: row.segments,
    } : null);
  }));
}
