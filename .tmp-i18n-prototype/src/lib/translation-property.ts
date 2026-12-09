import { currentTranslation, type StoredTranslation, type TranslationLocale, type TranslationSegment } from "./translation-contract";
import type { Property } from "./types";

/** Conservative triage: reject changed digit sequences before serving property
 * text. Equivalent numbers written out in words may also be rejected. */
export function propertyTranslationNumbersMatch(source: readonly TranslationSegment[], translated: readonly TranslationSegment[]): boolean {
  if (source.length !== translated.length) return false;
  const digits = (text: string) => text.replaceAll("²", "2").replaceAll("³", "3").match(/[0-9]+/g) ?? [];
  return source.every((segment, index) => segment.id === translated[index]?.id &&
    JSON.stringify(digits(segment.text)) === JSON.stringify(digits(translated[index].text)));
}

type PropertyChunk = { text:string; separator:string };
const encoder = new TextEncoder();
const chunkId = (paragraph: number, index: number, separator: string) => `description.${paragraph}.chunk.${index}.${encodeURIComponent(separator)}`;

/** Split oversized paragraphs only at whitespace and retain separators outside
 * model output. Unbreakable oversized tokens fail closed. */
function paragraphChunks(part: string, paragraph: number): PropertyChunk[] {
  const single = [{ id:`description.${paragraph}`, text:part }];
  if (encoder.encode(JSON.stringify(single)).byteLength <= 6_000) return [{ text:part, separator:"" }];
  const chunks: PropertyChunk[] = [];
  let remaining = part;
  while (encoder.encode(JSON.stringify([{ id:chunkId(paragraph, chunks.length, ""), text:remaining }])).byteLength > 6_000) {
    let bytes = 0;
    let end = 0;
    for (const symbol of remaining) {
      const length = encoder.encode(symbol).byteLength;
      if (bytes + length > 3_000) break;
      bytes += length;
      end += symbol.length;
    }
    const prefix = remaining.slice(0, end);
    const boundaries = [...prefix.matchAll(/\s+(?=\S)/g)];
    // Keep numeric expressions, currency and units together across chunks.
    const boundary = boundaries.reverse().find((candidate) => {
      if (candidate.index === undefined) return false;
      const before = remaining.slice(0, candidate.index).trimEnd().slice(-1);
      const after = remaining.slice(candidate.index + candidate[0].length).trimStart().slice(0, 1);
      return !/[\p{N}€$£]/u.test(before) && !/[\p{N}€$£]/u.test(after);
    });
    if (!boundary || boundary.index === undefined || !prefix.slice(0, boundary.index).trim()) throw new Error("Property text contains an oversized unbreakable segment");
    const text = remaining.slice(0, boundary.index);
    const separator = boundary[0];
    const id = chunkId(paragraph, chunks.length, separator);
    if (encoder.encode(JSON.stringify([{ id, text }])).byteLength > 6_000) throw new Error("Property chunk exceeds batch limit");
    chunks.push({ text, separator });
    remaining = remaining.slice(boundary.index + separator.length);
  }
  if (!remaining.trim()) throw new Error("Invalid property chunk");
  chunks.push({ text:remaining, separator:"" });
  return chunks;
}

/** Do not send structured data, contact information or user input to the model. */
export function propertyTranslationSegments(property: Property): TranslationSegment[] {
  const result: TranslationSegment[] = [{ id: "title", text: property.title }];
  // Preserve separators in the source instead of asking the model to reproduce them.
  property.description.split(/(\n\s*\n)/).forEach((part, index) => {
    if (part.trim()) {
      const chunks = paragraphChunks(part, index);
      if (chunks.length === 1) result.push({ id:`description.${index}`, text:part });
      else chunks.forEach((chunk, chunkIndex) => result.push({ id:chunkId(index, chunkIndex, chunk.separator), text:chunk.text }));
    }
  });
  return result;
}

export type PropertyTranslationResult = { property: Property; translated: boolean };

/** Caller must display a localized notice when translated is false. */
export async function applyPropertyTranslation(
  property: Property,
  locale: TranslationLocale,
  glossaryVersion: string,
  stored: StoredTranslation | null,
): Promise<PropertyTranslationResult | null> {
  if (!property.published) return null;
  const source = propertyTranslationSegments(property);
  const translated = await currentTranslation(source, locale, glossaryVersion, stored);
  if (!translated || !propertyTranslationNumbersMatch(source, translated)) return { property, translated: false };
  const byId = new Map(translated.map(({ id, text }) => [id, text]));
  const description = property.description.split(/(\n\s*\n)/).map((part, index) => {
    if (!part.trim()) return part;
    const chunks = paragraphChunks(part, index);
    if (chunks.length === 1) return byId.get(`description.${index}`) ?? part;
    return chunks.map((chunk, chunkIndex) => `${byId.get(chunkId(index, chunkIndex, chunk.separator)) ?? chunk.text}${chunk.separator}`).join("");
  }).join("");
  return { property: { ...property, title: byId.get("title")!, description }, translated: true };
}
