import "server-only";
import type { TeamMember } from "./team";
import type { BudgetScope } from "./translation-budget";
import { splitTranslationBatches } from "./translation-batches";
import { translationSourceHash, validateTranslationOutput, type StoredTranslation, type TranslationLocale, type TranslationSegment } from "./translation-contract";
import { teamTranslationSegments } from "./translation-team";
import { translatePublicSegments } from "./translation-provider";

type BudgetClient = Parameters<typeof translatePublicSegments>[0];
type TeamCheckpoint = { sourceHash:string; locale:TranslationLocale; scope:BudgetScope; glossaryVersion:string; segments:readonly TranslationSegment[]; onProgress(segments:readonly TranslationSegment[]):Promise<void> };

/** Candidate only. Send public profile text, never identity/contact fields as
 * separate inputs; recheck the current profile before saving an artifact. */
export async function generateTeamTranslation(client:BudgetClient, scope:BudgetScope, locale:TranslationLocale, glossaryVersion:string, member:TeamMember, apiKey:string, checkpoint?:TeamCheckpoint):Promise<{ kind:"complete"; translation:StoredTranslation } | { kind:"budget_unavailable" }> {
  const source = teamTranslationSegments(member);
  const sourceHash = await translationSourceHash(source, glossaryVersion);
  const completed = checkpoint?.segments ?? [];
  if (completed.length > source.length || (checkpoint && (checkpoint.sourceHash !== sourceHash || checkpoint.locale !== locale || checkpoint.scope !== scope || checkpoint.glossaryVersion !== glossaryVersion))) throw new Error("Invalid team checkpoint");
  const output:TranslationSegment[] = [];
  for (const batch of splitTranslationBatches(source, 30, 6_000)) {
    if (completed.length > output.length) {
      if (completed.length < output.length + batch.length) throw new Error("Invalid team checkpoint");
      const previous = validateTranslationOutput(batch, completed.slice(output.length, output.length + batch.length), "end_turn");
      if (!previous) throw new Error("Invalid team checkpoint");
      output.push(...previous);
      continue;
    }
    const result = await translatePublicSegments(client, scope, locale, "site", batch, apiKey);
    if (result.kind === "budget_unavailable") return result;
    output.push(...result.segments);
    if (checkpoint) await checkpoint.onProgress(output.slice());
  }
  const segments = validateTranslationOutput(source, output, "end_turn");
  if (!segments) throw new Error("Invalid team translation");
  return { kind:"complete", translation:{ locale, glossaryVersion, sourceHash, segments } };
}
