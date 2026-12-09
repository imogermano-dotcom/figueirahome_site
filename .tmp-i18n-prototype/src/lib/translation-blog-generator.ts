import "server-only";
import type { BlogPost } from "./blog";
import { blogTranslationSegments, applyBlogTranslation } from "./translation-blog";
import { splitTranslationBatches } from "./translation-batches";
import { translationSourceHash, type TranslationLocale, type TranslationSegment } from "./translation-contract";
import { translatePublicSegments } from "./translation-provider";
import type { BudgetScope } from "./translation-budget";

type BudgetClient = Parameters<typeof translatePublicSegments>[0];
type BlogGenerationResult =
  | { kind: "complete"; post: BlogPost; sourceHash: string; glossaryVersion: string }
  | { kind: "budget_unavailable" };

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
): Promise<BlogGenerationResult> {
  const source = blogTranslationSegments(post);
  const sourceHash = await translationSourceHash(source, glossaryVersion);
  const output: TranslationSegment[] = [];
  // Keep output headroom for expansion and thinking tokens; truncation is still
  // rejected and must be reviewed, never silently saved.
  for (const batch of splitTranslationBatches(source, 30, 6_000)) {
    const result = await translatePublicSegments(client, scope, locale, "blog", batch, apiKey);
    if (result.kind === "budget_unavailable") return result;
    output.push(...result.segments);
  }
  const translated = applyBlogTranslation(post, output, "end_turn");
  if (!translated) throw new Error("Invalid translated article");
  return { kind: "complete", post: translated, sourceHash, glossaryVersion };
}
