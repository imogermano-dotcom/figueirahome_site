import Link from "next/link";
import { VideoFooter } from "@/components/video-footer";
import { getAllBlogPosts } from "@/lib/blog";
import { getTranslatedBlogIndex } from "@/lib/translation-blog-server";

const text = {
  en: { heading: "Figueira Home blog", notice: "Some articles are currently available in Portuguese.", read: "Read article" },
  fr: { heading: "Blog Figueira Home", notice: "Certains articles sont actuellement disponibles en portugais.", read: "Lire l’article" },
} as const;

export function BlogFallbackNotice({ locale }: { locale: "en" | "fr" }) {
  const notice = locale === "en" ? "This article is currently available in Portuguese." : "Cet article est actuellement disponible en portugais.";
  return <aside className="bg-[var(--offwhite)] pt-28"><p className="container rounded-md border border-[var(--border)] bg-white p-4" role="status">{notice}</p></aside>;
}

export async function LocalizedBlogFallback({ locale }: { locale: "en" | "fr" }) {
  const posts = await getTranslatedBlogIndex(await getAllBlogPosts(), locale, "v1");
  const t = text[locale];
  return <><main className="container pb-20 pt-32"><h1 className="section-title">{t.heading}</h1>{posts.some((item) => !item.translated) && <p className="mt-5" role="status">{t.notice}</p>}{posts.some((item) => item.translated) && <p className="mt-5" role="status">{locale === "en" ? "Translated articles are drafts awaiting review." : "Les articles traduits sont des brouillons en attente de révision."}</p>}<ul className="mt-10 grid gap-6">{posts.map(({ post, translated }) => <li key={post.slug} className="border-b border-[var(--border)] pb-6"><h2 lang={translated ? (locale === "en" ? "en-GB" : "fr-FR") : "pt-PT"} className="text-xl font-bold">{post.title}</h2><p lang={translated ? (locale === "en" ? "en-GB" : "fr-FR") : "pt-PT"} className="mt-2">{post.description}</p><Link className="mt-3 inline-block font-bold text-[var(--blue)] underline" href={`/${locale}/blog/${post.slug}`} aria-label={`${t.read}: ${post.title}`}>{t.read}</Link></li>)}</ul></main><VideoFooter /></>;
}
