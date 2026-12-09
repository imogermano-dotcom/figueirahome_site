// One-off prototype refactor. Abort if the expected source structure changes.
const fs = require('node:fs');
const sourcePath = 'src/app/(pt)/blog/[slug]/page.tsx';
const source = fs.readFileSync(sourcePath, 'utf8');
const marker = 'export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {';
if (source.split(marker).length !== 2) throw new Error('Unexpected article source');
const imports = source.slice(0, source.indexOf('export async function generateMetadata'))
  .replace('import type { Metadata } from "next";\n', '')
  .replace('getAllBlogPosts, ', '');
let view = source.slice(source.indexOf(marker)).replace(marker,
  'export async function BlogPostView({ params, locale = "pt" }: { params: Promise<{ slug: string }>; locale?: "pt" | "en" | "fr" }) {\n  const prefix = locale === "pt" ? "" : `/${locale}`;');
view = view.replaceAll('href="/blog"', 'href={`${prefix}/blog`}')
  .replaceAll('href="/contacto"', 'href={`${prefix}/contacto`}')
  .replaceAll('href={`/blog/${relatedPost.slug}`}', 'href={`${prefix}/blog/${relatedPost.slug}`}');
if (view.includes('href="/blog"') || view.includes('href="/contacto"') || view.includes('href={`/blog/${relatedPost.slug}`}')) throw new Error('Unconverted link');
fs.writeFileSync('src/components/blog-post-view.tsx', imports + view);
const route = source.slice(0, source.indexOf(marker)).replace(/import Image from "next\/image";\n|import Link from "next\/link";\n|import \{ notFound \} from "next\/navigation";\n|import \{ ArrowLeft, ArrowUpRight, ChevronRight \} from "lucide-react";\n|import \{ VideoFooter \} from "@\/components\/video-footer";\n/g, '')
  .replace('getAllBlogPosts, formatBlogDate, getBlogPost, getRelatedBlogPosts, mergeBlogTableBlocks, toBlogTable', 'getAllBlogPosts, getBlogPost');
fs.writeFileSync(sourcePath, route + '\nimport { BlogPostView } from "@/components/blog-post-view";\n\nexport default function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) { return <BlogPostView params={params} />; }\n');
for (const locale of ['en', 'fr']) {
  const path = `src/app/${locale}/blog/[slug]/page.tsx`;
  let page = fs.readFileSync(path, 'utf8');
  page = page.replace('import BlogPostPage from "../../../(pt)/blog/[slug]/page";', 'import { BlogPostView } from "@/components/blog-post-view";')
    .replace('<BlogPostPage params={params} />', `<BlogPostView params={params} locale="${locale}" />`);
  fs.writeFileSync(path, page);
}
