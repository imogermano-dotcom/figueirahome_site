import type { Metadata } from "next";
import { BlogPostView } from "@/components/blog-post-view";
import { getBlogPost } from "@/lib/blog";
import { getTranslatedBlogPost } from "@/lib/translation-blog-server";
export const dynamic = "force-dynamic";
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  const localized = post ? await getTranslatedBlogPost(post, "fr", "v1") : null;
  return { title: localized?.post.title ?? "Article introuvable", ...(post ? { alternates: { canonical: `/blog/${slug}` } } : {}), robots: { index: false, follow: true } };
}
export default function Page({ params }: { params: Promise<{ slug: string }> }) { return <BlogPostView params={params} locale="fr" />; }
