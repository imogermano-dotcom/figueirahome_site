import type { Metadata } from "next";
import { getAllBlogPosts, getBlogPost } from "@/lib/blog";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  return post
    ? { title: post.title, description: post.description, alternates: { canonical: `/blog/${slug}` } }
    : { title: "Artigo não encontrado" };
}

export async function generateStaticParams() {
  const blogPosts = await getAllBlogPosts();
  return blogPosts.map(({ slug }) => ({ slug }));
}


import { BlogPostView } from "@/components/blog-post-view";

export default function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) { return <BlogPostView params={params} />; }
