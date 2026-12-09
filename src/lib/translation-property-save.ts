import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Property } from "./types";
import type { PropertyGenerationResult } from "./translation-property-generator";
import { propertyTranslationNumbersMatch, propertyTranslationSegments } from "./translation-property";
import { translationSourceHash, validateTranslationOutput } from "./translation-contract";

type Candidate = Extract<PropertyGenerationResult, { kind: "complete" }>;

/** The reader must fetch current eGO-derived data, not a cached snapshot.
 * Defensively handle repeated references by comparing each eligible source.
 * Reads also check the hash, protecting against changes after this recheck.
 */
export async function savePropertyTranslation(
  client: SupabaseClient,
  candidate: Candidate,
  readCurrentByRef: (ref: string) => Promise<readonly Property[]>,
): Promise<"saved" | "stale" | "review"> {
  const candidates = await readCurrentByRef(candidate.propertyRef);
  let source = null;
  for (const property of candidates) {
    if (!property.published || property.id !== candidate.propertyRef) continue;
    const segments = propertyTranslationSegments(property);
    if (await translationSourceHash(segments, candidate.glossaryVersion) === candidate.sourceHash) {
      source = segments;
      break;
    }
  }
  if (!source) return "stale";
  const segments = validateTranslationOutput(source, candidate.segments, "end_turn");
  if (!segments) throw new Error("Invalid translation candidate");
  const reviewRequired = !propertyTranslationNumbersMatch(source, segments);
  const { error } = await client.from("property_translations").upsert({
    property_ref: candidate.propertyRef,
    locale: candidate.locale,
    source_hash: candidate.sourceHash,
    glossary_version: candidate.glossaryVersion,
    segments,
    review_required: reviewRequired,
    updated_at: new Date().toISOString(),
  }, { onConflict: "property_ref,locale,source_hash,glossary_version" });
  if (error) throw new Error("Failed to save property translation");
  return reviewRequired ? "review" : "saved";
}
