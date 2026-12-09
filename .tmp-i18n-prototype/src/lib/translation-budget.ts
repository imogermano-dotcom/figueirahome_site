import { translationCostMicrousd, translationReservationMicrousd } from "./translation-cost";

type RpcResult<T> = { data: T | null; error: { message: string } | null };
type BudgetClient = {
  rpc(name: string, params: Record<string, unknown>): PromiseLike<RpcResult<unknown>>;
};
export type BudgetScope = "test" | "production";

export function translationBudgetPeriod(scope: BudgetScope, date: Date): string {
  if (Number.isNaN(date.getTime())) throw new Error("Invalid budget date");
  if (scope === "test") return "2000-01-01";
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}-01`;
}

/** Returns null if not provisioned or exhausted. Reserve before sending any
 * request, and enforce the text-only standard-call conditions in cost.ts. */
export async function reserveTranslationBudget(
  client: BudgetClient,
  scope: BudgetScope,
  maxOutputTokens: number,
  date = new Date(),
): Promise<string | null> {
  const amount = translationReservationMicrousd(maxOutputTokens);
  const result = await client.rpc("reserve_translation_budget", {
    p_scope: scope,
    p_period: translationBudgetPeriod(scope, date),
    p_amount: amount,
  });
  if (result.error) throw new Error("Could not reserve translation budget");
  if (result.data === null) return null;
  if (typeof result.data !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(result.data)) {
    throw new Error("Invalid budget reservation response");
  }
  return result.data;
}

/** Settle only with confirmed usage. An unknown provider result remains reserved
 * until reconciled, so retries cannot silently spend the same budget twice.
 */
export async function settleTranslationBudget(
  client: BudgetClient,
  reservationId: string,
  inputTokens: number,
  outputTokens: number,
): Promise<void> {
  const amount = translationCostMicrousd(inputTokens, outputTokens);
  const result = await client.rpc("settle_translation_budget", { p_id: reservationId, p_actual: amount });
  if (result.error || result.data !== true) throw new Error("Could not settle translation budget");
}
