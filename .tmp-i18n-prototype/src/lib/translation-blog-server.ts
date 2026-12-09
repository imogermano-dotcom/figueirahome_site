import "server-only";
import type { BlogPost, BlogPostMeta } from "./blog";
import { applyStoredBlogMetadata, applyStoredBlogTranslation } from "./translation-blog";
import type { StoredTranslation, TranslationLocale } from "./translation-contract";

function parseArtifact(raw: unknown, locale: TranslationLocale): StoredTranslation | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const candidate = raw as Record<string, unknown>;
  if (candidate.locale !== locale || typeof candidate.sourceHash !== "string" || typeof candidate.glossaryVersion !== "string" || !Array.isArray(candidate.segments)) return null;
  return candidate as StoredTranslation;
}

/** One small index per language; no imports of full article bodies here. */
export async function getTranslatedBlogIndex(posts: readonly BlogPostMeta[], locale: TranslationLocale, glossaryVersion: string) {
  try {
    const [indexModule, manifestModule] = locale === "en"
      ? await Promise.all([import("@/content/blog-translations/en/index.json"), import("@/content/blog-translations/en/manifest.json")])
      : await Promise.all([import("@/content/blog-translations/fr/index.json"), import("@/content/blog-translations/fr/manifest.json")]);
    const raw: unknown = indexModule.default;
    const manifest: unknown = manifestModule.default;
    if (!raw || typeof raw !== "object" || Array.isArray(raw) || !Array.isArray(manifest) || !manifest.every((slug) => typeof slug === "string")) throw new Error("Invalid blog index");
    const entries = raw as Record<string, unknown>;
    const available = new Set(manifest);
    return await Promise.all(posts.map((post) => applyStoredBlogMetadata(post, locale, glossaryVersion, available.has(post.slug) ? parseArtifact(entries[post.slug], locale) : null)));
  } catch {
    return posts.map((post) => ({ post, translated: false }));
  }
}

/** Per-language manifest and per-article artifact remain lazy; the large blog
 * archive must never be loaded into every cold Worker isolate. */
export async function getTranslatedBlogPost(post: BlogPost, locale: TranslationLocale, glossaryVersion: string) {
  const fallback = { post, translated: false };
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(post.slug)) return fallback;
  try {
    const manifest: unknown = locale === "en"
      ? (await import("@/content/blog-translations/en/manifest.json")).default
      : (await import("@/content/blog-translations/fr/manifest.json")).default;
    if (!Array.isArray(manifest) || !manifest.every((value) => typeof value === "string") || !manifest.includes(post.slug)) return fallback;
    const loaded = await import(`@/content/blog-translations/${locale}/${post.slug}.json`);
    const raw: unknown = loaded.default;
    const candidate = parseArtifact(raw, locale);
    return candidate ? await applyStoredBlogTranslation(post, locale, glossaryVersion, candidate) : fallback;
  } catch {
    // Missing/corrupt artifacts must never hide the current article.
    return fallback;
  }
}
