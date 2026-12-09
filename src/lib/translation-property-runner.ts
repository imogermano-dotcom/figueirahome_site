import type { Property } from "./types";
import { translationSourceHash, type TranslationLocale } from "./translation-contract";
import { propertyTranslationSegments } from "./translation-property";
import type { PropertyGenerationResult } from "./translation-property-generator";

type Candidate = Extract<PropertyGenerationResult, { kind: "complete" }>;
export type PropertyTranslationTask = { key: string; property: Property; locale: TranslationLocale; sourceHash: string };
type RunnerDependencies = {
  /** One batch read, scoped by both reference and source hash. */
  loadCurrent(tasks: readonly PropertyTranslationTask[], glossaryVersion: string): Promise<ReadonlySet<string>>;
  generate(task: PropertyTranslationTask, glossaryVersion: string): Promise<PropertyGenerationResult>;
  /** Must re-read current property data and reject stale or unpublished units. */
  save(candidate: Candidate): Promise<"saved" | "stale" | "review">;
};

export type PropertyRunResult = {
  attempted: number;
  saved: number;
  review: number;
  partial: number;
  stale: number;
  failed: number;
  invalid: number;
  budgetUnavailable: boolean;
  nextCursor: string | null;
};

/** Single-run orchestration; the scheduler must supply a durable cursor and
 * guarantee mutual exclusion between runs. No lease or cron is installed here.
 * Work is sequential, capped, and resumes after the last attempted task.
 */
export async function runPropertyTranslationPass(
  properties: readonly Property[],
  glossaryVersion: string,
  cursor: string | null,
  maxAttempts: number,
  dependencies: RunnerDependencies,
): Promise<PropertyRunResult> {
  if (!glossaryVersion.trim() || !Number.isInteger(maxAttempts) || maxAttempts < 1 || maxAttempts > 20) {
    throw new Error("Invalid property pass settings");
  }
  const result: PropertyRunResult = { attempted: 0, saved: 0, review: 0, partial: 0, stale: 0, failed: 0, invalid: 0, budgetUnavailable: false, nextCursor: null };
  const tasks = new Map<string, PropertyTranslationTask>();
  for (const property of properties) {
    if (!property.published || !property.id?.trim()) continue;
    let sourceHash: string;
    try { sourceHash = await translationSourceHash(propertyTranslationSegments(property), glossaryVersion); }
    catch { result.invalid++; continue; }
    for (const locale of ["en", "fr"] as const) {
      const key = JSON.stringify([property.id, sourceHash, locale]);
      tasks.set(key, { key, property, locale, sourceHash });
    }
  }
  const pending = [...tasks.values()].sort((a, b) => a.key < b.key ? -1 : a.key > b.key ? 1 : 0)
    .filter((task) => cursor === null || task.key > cursor);
  if (!pending.length) return result;
  const current = await dependencies.loadCurrent(pending, glossaryVersion);
  let lastAttempted = cursor;
  for (const task of pending) {
    if (current.has(task.key)) continue;
    if (result.attempted >= maxAttempts) { result.nextCursor = lastAttempted; return result; }
    try {
      const generated = await dependencies.generate(task, glossaryVersion);
      if (generated.kind === "budget_unavailable") {
        result.budgetUnavailable = true;
        result.nextCursor = lastAttempted;
        return result;
      }
      result.attempted++;
      lastAttempted = task.key;
      if (generated.kind === "partial") { result.partial++; continue; }
      if (generated.propertyRef !== task.property.id || generated.locale !== task.locale ||
          generated.sourceHash !== task.sourceHash || generated.glossaryVersion !== glossaryVersion) {
        result.failed++;
        continue;
      }
      const status = await dependencies.save(generated);
      if (status === "saved") result.saved++; else if (status === "review") result.review++; else result.stale++;
    } catch {
      // No source content, credentials or provider error messages in metrics.
      if (lastAttempted !== task.key) { result.attempted++; lastAttempted = task.key; }
      result.failed++;
    }
  }
  return result;
}
