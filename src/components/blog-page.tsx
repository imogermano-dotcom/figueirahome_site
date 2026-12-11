import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen, ChevronRight } from "lucide-react";
import { VideoFooter } from "@/components/video-footer";
import { getAllBlogPosts, getBlogPost, formatBlogDate } from "@/lib/blog";
import { loadBlog } from "@/i18n/load";
import { localizedPath, type Locale } from "@/lib/i18n";

// /blog nos 3 idiomas; os artigos em en/fr são rascunhos por rever (aviso no topo).
export async function blogMetadata(locale: Locale): Promise<Metadata> {
  const t = await loadBlog(locale);
  return { title: t.metaTitle, description: t.metaDescription, alternates: { canonical: localizedPath("/blog", locale) } };
}

export async function BlogPage({ locale }: { locale: Locale }) {
  const t = await loadBlog(locale);
  const href = (path: string) => localizedPath(path, locale);
  const blogPosts = await getAllBlogPosts(locale);
  const featuredPost = [...blogPosts].sort((first, second) => (second.publishedAt ?? "").localeCompare(first.publishedAt ?? ""))[0];
  const remainingPosts = blogPosts.filter((post) => post.slug !== featuredPost.slug);
  const featuredParagraphs = ((await getBlogPost(featuredPost.slug, locale))?.blocks ?? []).filter((block) => block.type === "paragraph").slice(0, 2);

  return (
    <>
      <main className="overflow-hidden bg-white pt-[72px]">
        <section className="container pb-[72px] pt-[76px]">
          <p className="flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.11em] text-[#002fa7]"><BookOpen size={15} aria-hidden="true" /> Figueira Home</p>
          <div className="mt-5"><h1 className="!font-sans text-[clamp(2rem,3.3vw,2.85rem)] font-bold leading-[1.04] tracking-[-.055em] text-[#101820]">{t.heading}</h1><p className="mt-5 max-w-[540px] text-[1.05rem] leading-7 text-[#40505e]">{t.intro}</p>{t.notice && <p className="mt-5 max-w-[540px] border-l-4 border-[#005aa9] bg-[#edf2f5] px-4 py-3 text-sm leading-6 text-[#2d3b48]">{t.notice} <Link prefetch={false} href="/blog" hrefLang="pt-PT" className="font-bold text-[#005aa9] underline underline-offset-4">{t.noticeLink}</Link></p>}</div>
        </section>

        <section className="container pb-[88px]" aria-labelledby="featured-article-title">
          <p className="border-b border-[#101820] pb-[13px] font-sans text-xs font-bold uppercase tracking-[0.11em] text-[#002fa7]">{t.featured}</p>
          <article className="grid border-b border-[#101820] bg-white md:grid-cols-[1.1fr_.9fr]">
            <div className="relative min-h-[320px] overflow-hidden bg-[#002fa7]">
              {featuredPost.coverImage && <Image src={featuredPost.coverImage} alt={featuredPost.coverImageAlt ?? `${t.coverAlt}: ${featuredPost.title}`} fill priority sizes="(min-width: 768px) 55vw, 100vw" className="object-cover" />}
              <h2 id="featured-article-title" className="absolute bottom-0 left-0 right-6 m-0 bg-[#005aa9] px-6 py-5 !font-sans text-[clamp(1.35rem,2.3vw,2rem)] font-bold leading-tight tracking-[-.03em] text-white sm:right-10 sm:px-8">{featuredPost.title}</h2>
            </div>
            <div className="flex flex-col px-7 py-8 sm:px-9 md:py-10 md:pt-0">
              <p className="font-sans text-xs font-bold uppercase tracking-[0.11em] text-[#002fa7]">{featuredPost.category}{featuredPost.publishedAt && <><span> · </span><time dateTime={featuredPost.publishedAt}>{formatBlogDate(featuredPost.publishedAt, locale)}</time></>} <span> · </span>{featuredPost.readTime}</p>
              <div className="mt-5 space-y-4 text-[1.02rem] leading-7 text-[#40505e]">{featuredParagraphs.length > 0 ? featuredParagraphs.map((block, index) => <p key={index} className="m-0">{block.text}</p>) : <p className="m-0">{featuredPost.description}</p>}</div>
              <Link href={href(`/blog/${featuredPost.slug}`)} className="mt-8 inline-flex w-fit items-center gap-2 bg-[#005aa9] px-5 py-3 font-sans text-sm font-bold text-white transition-colors hover:bg-[#002fa7]">{`${t.readMore} `}<ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
          </article>
        </section>

        <section className="container pb-[76px]" aria-labelledby="all-articles-title">
          <div className="flex flex-col justify-between gap-4 border-b border-[#101820] pb-4 sm:flex-row sm:items-baseline"><p className="font-sans text-xs font-bold uppercase tracking-[0.11em] text-[#002fa7]">{t.allArticles}</p><h2 id="all-articles-title" className="m-0 !font-sans text-lg font-bold tracking-[-.02em]">{t.allArticlesSub}</h2></div>
          <div>{remainingPosts.map((post, index) => <Link key={post.slug} href={href(`/blog/${post.slug}`)} className="grid grid-cols-[52px_minmax(0,1fr)_28px] items-center gap-4 border-b border-[#c7d0da] py-[30px] transition-all hover:pl-3 hover:text-[#002fa7] sm:grid-cols-[80px_minmax(0,1fr)_28px] sm:gap-5"><span className="font-sans text-sm font-bold text-[#002fa7]">{String(index + 1).padStart(2, "0")}</span><div><p className="font-sans text-xs font-bold uppercase tracking-[0.11em] text-[#002fa7]">{post.category}{post.publishedAt && <><span> · </span><time dateTime={post.publishedAt}>{formatBlogDate(post.publishedAt, locale)}</time></>} <span> · </span>{post.readTime}</p><h3 className="my-3 !font-sans text-[clamp(1.4rem,2.6vw,2rem)] font-bold leading-none tracking-[-.045em]">{post.title}</h3><p className="max-w-[620px] leading-6 text-[#52616e]">{post.description}</p></div><ChevronRight size={24} aria-hidden="true" /></Link>)}</div>
        </section>

        <section className="container mb-[88px] flex flex-col justify-between gap-5 border-y border-[#101820] py-7 sm:flex-row sm:items-center"><p className="m-0 font-sans text-[clamp(1.45rem,2.5vw,2.1rem)] font-bold leading-tight tracking-[-.04em] text-[#101820]">{t.question}</p><Link href={href("/contacto")} className="inline-flex shrink-0 items-center gap-2 font-sans text-sm font-bold text-[#002fa7] underline underline-offset-4">{`${t.contactUs} `}<ArrowUpRight size={17} aria-hidden="true" /></Link></section>
      </main>
      <VideoFooter />
    </>
  );
}
