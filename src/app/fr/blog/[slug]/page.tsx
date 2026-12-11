import { BlogPostPage, blogPostMetadata, blogStaticParams } from "@/components/blog-post-page";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = blogStaticParams;

export async function generateMetadata({ params }: Props) {
  return blogPostMetadata("fr", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <BlogPostPage locale="fr" slug={(await params).slug} />;
}
