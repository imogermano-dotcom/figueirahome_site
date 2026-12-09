import "server-only";
import { reserveTranslationBudget, settleTranslationBudget, type BudgetScope } from "./translation-budget";
import { validateTranslationOutput, type TranslationLocale, type TranslationSegment } from "./translation-contract";

type BudgetClient = Parameters<typeof reserveTranslationBudget>[0];
type ProviderResult = { kind: "translated"; segments: TranslationSegment[] } | { kind: "budget_unavailable" };
export type TranslationContentKind = "property" | "blog" | "quiz" | "site" | "site-markup" | "legal";

const model = "claude-haiku-5-5";
const system = "Translate Portuguese public real-estate content faithfully. Do not add, omit, infer or change facts, quantities, conditions, estimates, names or property typologies. Preserve each ID and its original order. Do not create paragraph breaks inside a segment. Keep Figueira da Foz unchanged. For real-estate frações use property units / lots immobiliers; rentabilizar means generate income / générer des revenus without restricting it to letting. Preserve the qualification of viabilidade de construção without claiming permission or adding conditions. Return only a JSON array of objects {id,text}, no Markdown.";

/** Internal trusted-source translation only. This must never back a public
 * arbitrary-text endpoint. No tools, images, cache or paid API features are
 * accepted, keeping the reservation bound in translation-cost.ts applicable.
 */
export async function translatePublicSegments(
  client: BudgetClient,
  scope: BudgetScope,
  locale: TranslationLocale,
  kind: TranslationContentKind,
  segments: readonly TranslationSegment[],
  apiKey: string,
): Promise<ProviderResult> {
  if (!apiKey || !segments.length || segments.length > 100 ||
      !validateTranslationOutput(segments, segments, "end_turn")) throw new Error("Invalid translation request");
  // Long articles and legal text can require more output tokens, including reasoning.
  const maxOutputTokens = kind === "legal" || kind === "blog" ? 8000 : 4000;
  const input = JSON.stringify(segments);
  if (new TextEncoder().encode(input).byteLength > 32_000) throw new Error("Translation batch too large");
  const reservationId = await reserveTranslationBudget(client, scope, maxOutputTokens);
  if (!reservationId) return { kind: "budget_unavailable" };

  // Do not retry or release the reservation on a timeout: provider billing may
  // have occurred even when the response was lost. Reconcile it separately.
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "anthropic-version": "2023-06-01", "x-api-key": apiKey },
    body: JSON.stringify({
      model,
      max_tokens: maxOutputTokens,
      system,
      messages: [{ role: "user", content: `Translate to ${locale === "en" ? "British English" : "French of France"}. ${kind === "quiz" ? "Quiz questions and answer options belong together; retain the first-person perspective and hypothetical tense of each answer. Use informal tu in French." : kind === "legal" ? "This is legal policy text: retain every qualification and obligation, legal reference, number, email address, company name and the literal WhatsApp opt-out word PARAR. Preserve all markers such as ⟦0⟧ and ⟦/0⟧ exactly and in the same order. Do not add HTML or explanations." : kind === "site-markup" ? "Preserve the tone and formality. Keep every marker such as ⟦0⟧ and ⟦/0⟧ exactly and in the same order. Do not add HTML." : "Preserve the tone and formality of the source."} ${input}` }],
    }),
    signal: AbortSignal.timeout(60_000),
  });
  if (!response.ok) throw new Error("Translation provider request failed; reservation remains pending");
  const raw: unknown = await response.json();
  if (!raw || typeof raw !== "object") throw new Error("Invalid provider response; reservation remains pending");
  const data = raw as { usage?: { input_tokens?: unknown; output_tokens?: unknown; cache_creation_input_tokens?: unknown; cache_read_input_tokens?: unknown }; content?: unknown; stop_reason?: unknown };
  const usage = data.usage;
  if (!usage || typeof usage.input_tokens !== "number" || typeof usage.output_tokens !== "number" ||
      (usage.cache_creation_input_tokens !== undefined && usage.cache_creation_input_tokens !== 0) ||
      (usage.cache_read_input_tokens !== undefined && usage.cache_read_input_tokens !== 0)) {
    throw new Error("Invalid provider usage; reservation remains pending");
  }
  // Even invalid or truncated translations can incur charges.
  await settleTranslationBudget(client, reservationId, usage.input_tokens, usage.output_tokens);
  if (data.stop_reason !== "end_turn") throw new Error("Invalid translation output: incomplete response");
  if (!Array.isArray(data.content)) throw new Error("Invalid translation output: missing content");
  const text = data.content.filter((block): block is { type: "text"; text: string } =>
    Boolean(block && typeof block === "object" && block.type === "text" && typeof block.text === "string"))
    .map((block) => block.text).join("");
  let parsed: unknown;
  try { parsed = JSON.parse(text); } catch { throw new Error("Invalid translation output: malformed JSON"); }
  const output = validateTranslationOutput(segments, parsed, typeof data.stop_reason === "string" ? data.stop_reason : null);
  if (!output) throw new Error("Invalid translation output: segment validation failed");
  return { kind: "translated", segments: output };
}
