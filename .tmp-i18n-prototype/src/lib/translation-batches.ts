import { validateTranslationOutput, type TranslationSegment } from "./translation-contract";

/** Build bounded, ordered batches without breaking an individual segment.
 * Do not use for a quiz unless each question and its options stay together.
 */
export function splitTranslationBatches(
  segments: readonly TranslationSegment[],
  maxItems = 100,
  maxBytes = 32_000,
): TranslationSegment[][] {
  if (!validateTranslationOutput(segments, segments, "end_turn") ||
      !Number.isInteger(maxItems) || maxItems < 1 || maxItems > 100 ||
      !Number.isInteger(maxBytes) || maxBytes < 1 || maxBytes > 32_000) {
    throw new Error("Invalid translation batch input");
  }
  const encoder = new TextEncoder();
  const fits = (items: readonly TranslationSegment[]) => encoder.encode(JSON.stringify(items)).byteLength <= maxBytes;
  const batches: TranslationSegment[][] = [];
  let current: TranslationSegment[] = [];
  for (const segment of segments) {
    if (!fits([segment])) throw new Error("Translation segment exceeds batch limit");
    const next = [...current, segment];
    if (next.length > maxItems || !fits(next)) {
      batches.push(current);
      current = [segment];
    } else {
      current = next;
    }
  }
  if (current.length) batches.push(current);
  return batches;
}
