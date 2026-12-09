import "server-only";
import { splitTranslationBatches } from "./translation-batches";
import { translationSourceHash, validateTranslationOutput, type TranslationLocale, type TranslationSegment } from "./translation-contract";
import type { BudgetScope } from "./translation-budget";
import { translatePublicSegments } from "./translation-provider";

type BudgetClient = Parameters<typeof translatePublicSegments>[0];
export type LegalSource = {
  document: "privacy" | "cookies";
  hash: string;
  segments: TranslationSegment[];
};
type LegalResult =
  | { kind: "complete"; document: LegalSource["document"]; sourceHash: string; textHash: string; glossaryVersion: string; locale: TranslationLocale; segments: TranslationSegment[] }
  | { kind: "budget_unavailable" };
export type LegalCandidate = Extract<LegalResult, { kind: "complete" }>;
type LegalCheckpoint = { sourceHash:string; textHash:string; locale:TranslationLocale; scope:BudgetScope; glossaryVersion:string; segments:readonly TranslationSegment[]; onProgress(segments:readonly TranslationSegment[]):Promise<void> };
export type LegalInline = { tag: "a" | "Link" | "strong"; attrs: { href?: string; target?: string; rel?: string } };
export type LegalNode = { id: string; tag: "h1" | "h2" | "p"; inline: LegalInline[] };
export type LegalPart = { kind: "text"; text: string } | { kind: "element"; element: LegalInline; children: LegalPart[] };
export type LegalParagraph = { tag: LegalNode["tag"]; parts: LegalPart[] };

/** Inline markup belongs to the trusted source, never to the model output. */
export function validateLegalMarkers(source: readonly TranslationSegment[], translated: unknown): TranslationSegment[] | null {
  const result = validateTranslationOutput(source, translated, "end_turn");
  if (!result) return null;
  const markers = (text: string) => text.match(/⟦\/?\d+⟧/g) ?? [];
  const protectedValues = (text: string) => {
    const withoutMarkers = text.replace(/⟦\/?\d+⟧/g, "");
    return {
      numbers: withoutMarkers.match(/\d+/g) ?? [],
      addresses: withoutMarkers.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}|(?:www\.)?[a-z0-9-]+\.(?:pt|org)\b/gi) ?? [],
      optOut: /\bPARAR\b/.test(withoutMarkers),
    };
  };
  for (let index = 0; index < source.length; index++) {
    const text = result[index].text;
    if (JSON.stringify(markers(text)) !== JSON.stringify(markers(source[index].text)) ||
        /[⟦⟧]/.test(text.replace(/⟦\/?\d+⟧/g, "")) ||
        JSON.stringify(protectedValues(text)) !== JSON.stringify(protectedValues(source[index].text))) return null;
  }
  return result;
}

/** Reconstruct using only trusted source tags and links. Model output is always
 * text, never HTML. An outdated source, locale or glossary produces no page.
 */
export async function reconstructLegalTranslation(
  source: LegalSource & { nodes: LegalNode[] },
  candidate: LegalCandidate,
  locale: TranslationLocale,
  glossaryVersion: string,
): Promise<LegalParagraph[] | null> {
  if (candidate.kind !== "complete" || candidate.document !== source.document || candidate.sourceHash !== source.hash ||
      candidate.locale !== locale || candidate.glossaryVersion !== glossaryVersion ||
      candidate.textHash !== await translationSourceHash(source.segments, glossaryVersion) ||
      !Array.isArray(source.nodes) || source.nodes.length !== source.segments.length) return null;
  const validated = validateLegalMarkers(source.segments, candidate.segments);
  if (!validated) return null;
  const result: LegalParagraph[] = [];
  for (let i = 0; i < validated.length; i++) {
    const node = source.nodes[i];
    if (!node || node.id !== validated[i].id || !["h1", "h2", "p"].includes(node.tag) || !Array.isArray(node.inline)) return null;
    const root: LegalPart[] = [];
    const stack: { index: number; children: LegalPart[] }[] = [];
    const used = new Set<number>();
    const target = () => stack.length ? stack[stack.length - 1].children : root;
    const text = validated[i].text;
    const pattern = /⟦(\/)?(\d+)⟧/g;
    let last = 0;
    for (const match of text.matchAll(pattern)) {
      if (match.index! > last) target().push({ kind: "text", text: text.slice(last, match.index) });
      const index = Number(match[2]);
      if (match[1]) {
        if (!stack.length || stack[stack.length - 1].index !== index) return null;
        stack.pop();
      } else {
        const element = node.inline[index];
        if (!element || used.has(index) || !["a", "Link", "strong"].includes(element.tag) || !element.attrs ||
            (element.tag !== "strong" && (typeof element.attrs.href !== "string" || !/^(?:https:\/\/|mailto:|\/(?!\/))/.test(element.attrs.href))) ||
            (element.attrs.target !== undefined && element.attrs.target !== "_blank")) return null;
        used.add(index);
        const children: LegalPart[] = [];
        target().push({ kind: "element", element, children });
        stack.push({ index, children });
      }
      last = match.index! + match[0].length;
    }
    if (last < text.length) target().push({ kind: "text", text: text.slice(last) });
    if (stack.length || used.size !== node.inline.length) return null;
    result.push({ tag: node.tag, parts: root });
  }
  return result;
}

/** Returns a review candidate only; no storage, route, or production changes.
 * Callers must re-extract the source and compare its hash before publishing.
 */
export async function generateLegalTranslation(
  client: BudgetClient,
  scope: BudgetScope,
  locale: TranslationLocale,
  glossaryVersion: string,
  source: LegalSource,
  apiKey: string,
  checkpoint?: LegalCheckpoint,
): Promise<LegalResult> {
  if ((source.document !== "privacy" && source.document !== "cookies") || !/^[a-f0-9]{64}$/.test(source.hash)) {
    throw new Error("Invalid legal document source");
  }
  const textHash = await translationSourceHash(source.segments, glossaryVersion);
  const output: TranslationSegment[] = [];
  const completed = checkpoint?.segments ?? [];
  if (completed.length > source.segments.length || (checkpoint && (checkpoint.sourceHash !== source.hash || checkpoint.textHash !== textHash ||
      checkpoint.locale !== locale || checkpoint.scope !== scope || checkpoint.glossaryVersion !== glossaryVersion))) throw new Error("Invalid legal checkpoint");
  for (const batch of splitTranslationBatches(source.segments, 20, 6_000)) {
    if (completed.length > output.length) {
      if (completed.length < output.length + batch.length) throw new Error("Invalid legal checkpoint");
      const previous = validateLegalMarkers(batch, completed.slice(output.length, output.length + batch.length));
      if (!previous) throw new Error("Invalid legal checkpoint");
      output.push(...previous);
      continue;
    }
    const result = await translatePublicSegments(client, scope, locale, "legal", batch, apiKey);
    if (result.kind === "budget_unavailable") return result;
    const validated = validateLegalMarkers(batch, result.segments);
    if (!validated) throw new Error("Invalid legal translation markers");
    output.push(...validated);
    if (checkpoint) await checkpoint.onProgress(output.slice());
  }
  const segments = validateLegalMarkers(source.segments, output);
  if (!segments) throw new Error("Invalid legal translation");
  return { kind: "complete", document: source.document, sourceHash: source.hash, textHash, glossaryVersion, locale, segments };
}
