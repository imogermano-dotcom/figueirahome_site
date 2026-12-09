/** USD millionths at the documented standard rates for Haiku 5.5.
 * No cache is requested by the initial implementation. Any price, tier or
 * pricing-model change requires updating and reviewing this module first.
 */
export function translationCostMicrousd(inputTokens: number, outputTokens: number): number {
  if (!Number.isSafeInteger(inputTokens) || inputTokens < 0 || inputTokens > 1_000_000 ||
      !Number.isSafeInteger(outputTokens) || outputTokens < 0 || outputTokens > 128_000) {
    throw new Error("Unsupported translation token usage");
  }
  // Long prompts (>100k) cost $0.50/M input and $2.50/M output.
  const multiplier = inputTokens > 100_000 ? 5 : 1;
  return Math.ceil(multiplier * (inputTokens + outputTokens * 5) / 10);
}

/** Reserve the full 1M context at the higher long-context rates, regardless of
 * token-count estimates. Valid only for text-only standard Messages calls with
 * no tools, prompt caching or extra billable features. Reconcile actual usage.
 */
export function translationReservationMicrousd(maxOutputTokens: number): number {
  if (maxOutputTokens < 1) throw new Error("Output limit required");
  const cost = translationCostMicrousd(1_000_000, maxOutputTokens);
  if (cost < 1) throw new Error("Invalid reservation");
  return cost;
}
