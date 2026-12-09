import "server-only";
import type { Property } from "./types";
import type { BudgetScope } from "./translation-budget";
import { splitTranslationBatches } from "./translation-batches";
import { translationSourceHash, validateTranslationOutput, type TranslationLocale, type TranslationSegment } from "./translation-contract";
import { propertyTranslationSegments } from "./translation-property";
import { translatePublicSegments } from "./translation-provider";

type BudgetClient = Parameters<typeof translatePublicSegments>[0];
export type PropertyGenerationResult =
  | { kind: "complete"; propertyRef: string; locale: TranslationLocale; sourceHash: string; glossaryVersion: string; segments: TranslationSegment[] }
  | { kind: "partial" }
  | { kind: "budget_unavailable" };
type PropertyCheckpoint = { sourceHash:string; locale:TranslationLocale; scope:BudgetScope; glossaryVersion:string; segments:readonly TranslationSegment[]; maxBatches:number; onProgress(segments:readonly TranslationSegment[]):Promise<void> };

/** Only published properties may be sent. This returns a candidate but writes
 * nothing; a caller must re-read and re-hash current source before persisting.
 */
export async function generatePropertyTranslation(
  client: BudgetClient,
  scope: BudgetScope,
  locale: TranslationLocale,
  glossaryVersion: string,
  property: Property,
  apiKey: string,
  checkpoint?: PropertyCheckpoint,
): Promise<PropertyGenerationResult> {
  if (!property.published || !property.id.trim()) throw new Error("Property is not eligible for translation");
  const source = propertyTranslationSegments(property);
  const sourceHash = await translationSourceHash(source, glossaryVersion);
  const output: TranslationSegment[] = [];
  const completed = checkpoint?.segments ?? [];
  if (completed.length > source.length || (checkpoint && (checkpoint.sourceHash !== sourceHash || checkpoint.locale !== locale || checkpoint.scope !== scope ||
      checkpoint.glossaryVersion !== glossaryVersion || !Number.isInteger(checkpoint.maxBatches) || checkpoint.maxBatches < 1 || checkpoint.maxBatches > 2))) throw new Error("Invalid property checkpoint");
  let generatedBatches = 0;
  for (const batch of splitTranslationBatches(source, 30, 6_000)) {
    if (completed.length > output.length) {
      if (completed.length < output.length + batch.length) throw new Error("Invalid property checkpoint");
      const previous = validateTranslationOutput(batch, completed.slice(output.length, output.length + batch.length), "end_turn");
      if (!previous) throw new Error("Invalid property checkpoint");
      output.push(...previous);
      continue;
    }
    if (checkpoint && generatedBatches >= checkpoint.maxBatches) return { kind:"partial" };
    const result = await translatePublicSegments(client, scope, locale, "property", batch, apiKey);
    if (result.kind === "budget_unavailable") return result;
    output.push(...result.segments);
    generatedBatches++;
    if (checkpoint) await checkpoint.onProgress(output.slice());
  }
  const segments = validateTranslationOutput(source, output, "end_turn");
  if (!segments) throw new Error("Invalid translated property");
  return { kind: "complete", propertyRef: property.id, locale, sourceHash, glossaryVersion, segments };
}
