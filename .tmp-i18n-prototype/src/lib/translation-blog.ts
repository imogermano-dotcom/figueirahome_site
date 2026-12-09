import type { BlogBlock, BlogPost, BlogPostMeta } from "./blog";
import { currentTranslation, translationSourceHash, validateTranslationOutput, type StoredTranslation, type TranslationLocale, type TranslationSegment } from "./translation-contract";

const metaFields = ["category", "title", "description", "readTime", "coverImageAlt"] as const;

export function blogMetadataSegments(post: BlogPostMeta): TranslationSegment[] {
  return metaFields.flatMap((field) => {
    const text = post[field];
    return text && text.trim() ? [{ id: `meta.${field}`, text }] : [];
  });
}

/** Split table text on the exact separator convention used by the blog renderer.
 * The separators, empty cells and block marker stay in the source, outside AI.
 */
function tableParts(line: string) {
  return line.split(/( {2,})/);
}

export function blogTranslationSegments(post: BlogPost): TranslationSegment[] {
  const segments: TranslationSegment[] = [];
  const add = (id: string, text: string | undefined) => {
    if (text && text.trim() && text !== "\u0000") segments.push({ id, text });
  };
  segments.push(...blogMetadataSegments(post));
  post.blocks.forEach((block, blockIndex) => {
    if (block.type === "heading" || block.type === "paragraph") {
      add(`block.${blockIndex}.text`, block.text);
    } else if (block.type === "list") {
      block.items.forEach((item, index) => add(`block.${blockIndex}.item.${index}`, item));
    } else {
      block.lines.forEach((line, lineIndex) => tableParts(line).forEach((part, partIndex) => {
        add(`block.${blockIndex}.line.${lineIndex}.part.${partIndex}`, part);
      }));
    }
  });
  return segments;
}

/** Apply only a validated complete translation. Structural data, image paths,
 * author, slug and publication date remain exactly as in the source article.
 */
export function applyBlogTranslation(post: BlogPost, output: unknown, stopReason: string | null): BlogPost | null {
  const source = blogTranslationSegments(post);
  const validated = validateTranslationOutput(source, output, stopReason);
  if (!validated) return null;
  // The table parser uses two spaces as a cell separator; generated separators
  // or line breaks inside a cell would silently change the table structure.
  if (validated.some(({ id, text }) => id.includes(".line.") && / {2,}|[\r\n\u0000]/.test(text))) return null;
  const translated = new Map(validated.map(({ id, text }) => [id, text]));
  const get = (id: string, fallback: string) => translated.get(id) ?? fallback;
  const blocks: BlogBlock[] = post.blocks.map((block, blockIndex) => {
    if (block.type === "heading" || block.type === "paragraph") {
      return { ...block, text: get(`block.${blockIndex}.text`, block.text) };
    }
    if (block.type === "list") {
      return { ...block, items: block.items.map((item, index) => get(`block.${blockIndex}.item.${index}`, item)) };
    }
    return {
      ...block,
      lines: block.lines.map((line, lineIndex) => tableParts(line).map((part, partIndex) =>
        get(`block.${blockIndex}.line.${lineIndex}.part.${partIndex}`, part)).join("")),
    };
  });
  return {
    ...post,
    category: get("meta.category", post.category),
    title: get("meta.title", post.title),
    description: get("meta.description", post.description),
    readTime: get("meta.readTime", post.readTime),
    coverImageAlt: post.coverImageAlt === undefined ? undefined : get("meta.coverImageAlt", post.coverImageAlt),
    blocks,
  };
}

/** A translation is usable only for the current text and glossary. Preserve
 * current Portuguese content when a stored artifact is missing or stale. */
export async function applyStoredBlogTranslation(post: BlogPost, locale: TranslationLocale, glossaryVersion: string, stored: StoredTranslation | null): Promise<{ post: BlogPost; translated: boolean }> {
  const segments = await currentTranslation(blogTranslationSegments(post), locale, glossaryVersion, stored);
  const translated = segments && applyBlogTranslation(post, segments, "end_turn");
  return translated ? { post: translated, translated: true } : { post, translated: false };
}

/** Recheck the latest source immediately before an artifact is written. */
export async function prepareBlogArtifact(currentPost: BlogPost, candidate: StoredTranslation): Promise<StoredTranslation | null> {
  const checked = await applyStoredBlogTranslation(currentPost, candidate.locale, candidate.glossaryVersion, candidate);
  if (!checked.translated) return null;
  return { locale: candidate.locale, glossaryVersion: candidate.glossaryVersion, sourceHash: candidate.sourceHash, segments: candidate.segments };
}

/** The index can be translated without importing article bodies on each load. */
export async function prepareBlogMetadataArtifact(post: BlogPost, candidate: StoredTranslation): Promise<StoredTranslation | null> {
  const checked = await prepareBlogArtifact(post, candidate);
  if (!checked) return null;
  const source = blogMetadataSegments(post);
  const ids = new Set(source.map(({ id }) => id));
  return { locale: checked.locale, glossaryVersion: checked.glossaryVersion, sourceHash: await translationSourceHash(source, checked.glossaryVersion), segments: checked.segments.filter(({ id }) => ids.has(id)) };
}

export async function applyStoredBlogMetadata(post: BlogPostMeta, locale: TranslationLocale, glossaryVersion: string, stored: StoredTranslation | null): Promise<{ post: BlogPostMeta; translated: boolean }> {
  const validated = await currentTranslation(blogMetadataSegments(post), locale, glossaryVersion, stored);
  if (!validated) return { post, translated: false };
  const values = new Map(validated.map(({ id, text }) => [id, text]));
  return { translated: true, post: {
    ...post,
    category: values.get("meta.category") ?? post.category,
    title: values.get("meta.title") ?? post.title,
    description: values.get("meta.description") ?? post.description,
    readTime: values.get("meta.readTime") ?? post.readTime,
    coverImageAlt: post.coverImageAlt === undefined ? undefined : values.get("meta.coverImageAlt") ?? post.coverImageAlt,
  } };
}
