import "server-only";
import type { BlogPost } from "./blog";
import { blogTranslationSegments, applyBlogTranslation } from "./translation-blog";
import { splitTranslationBatches } from "./translation-batches";
import { translationSourceHash, validateTranslationOutput, type TranslationLocale, type TranslationSegment } from "./translation-contract";
import { translatePublicSegments } from "./translation-provider";
import type { BudgetScope } from "./translation-budget";

type BudgetClient = Parameters<typeof translatePublicSegments>[0];
type BlogGenerationResult =
  | { kind: "complete"; post: BlogPost; locale: TranslationLocale; segments: TranslationSegment[]; sourceHash: string; glossaryVersion: string }
  | { kind: "budget_unavailable" };
type BlogCheckpoint = { sourceHash: string; locale: TranslationLocale; scope: BudgetScope; glossaryVersion: string; segments: readonly TranslationSegment[]; onProgress(segments: readonly TranslationSegment[]): Promise<void> };
function validBatch(source: readonly TranslationSegment[], candidate: unknown) {
  const result = validateTranslationOutput(source, candidate, "end_turn");
  return result && !result.some(({ id, text }) => id.includes(".line.") && / {2,}|[\r\n\u0000]/.test(text)) ? result : null;
}

/** No partial article is returned when a batch fails or the budget runs out.
 * Callers must recheck the source hash before saving; this function writes nothing.
 */
export async function generateBlogTranslation(
  client: BudgetClient,
  scope: BudgetScope,
  locale: TranslationLocale,
  glossaryVersion: string,
  post: BlogPost,
  apiKey: string,
  checkpoint?: BlogCheckpoint,
): Promise<BlogGenerationResult> {
  const source = blogTranslationSegments(post);
  const sourceHash = await translationSourceHash(source, glossaryVersion);
  const output: TranslationSegment[] = [];
  const completed = checkpoint?.segments ?? [];
  if (completed.length > source.length || (checkpoint && (checkpoint.sourceHash !== sourceHash || checkpoint.locale !== locale || checkpoint.scope !== scope || checkpoint.glossaryVersion !== glossaryVersion))) throw new Error("Invalid article checkpoint");
  // Keep output headroom for expansion and thinking tokens; truncation is still
  // rejected and must be reviewed, never silently saved.
  for (const batch of splitTranslationBatches(source, 30, 6_000)) {
    if (completed.length > output.length) {
      if (completed.length < output.length + batch.length) throw new Error("Invalid article checkpoint");
      const previous = validBatch(batch, completed.slice(output.length, output.length + batch.length));
      if (!previous) throw new Error("Invalid article checkpoint");
      output.push(...previous);
      continue;
    }
    const result = await translatePublicSegments(client, scope, locale, "blog", batch, apiKey);
    if (result.kind === "budget_unavailable") return result;
    const translated = validBatch(batch, result.segments);
    if (!translated) throw new Error("Invalid translated article batch");
    output.push(...translated);
    if (checkpoint) await checkpoint.onProgress(output.slice());
  }
  const translated = applyBlogTranslation(post, output, "end_turn");
  if (!translated) throw new Error("Invalid translated article");
  return { kind: "complete", post: translated, locale, segments: output, sourceHash, glossaryVersion };
}
