import type { Metadata } from "next";
import { LocalizedBlogFallback } from "@/components/localized-blog-fallback";
export const metadata: Metadata = { title: "Blog", alternates: { canonical: "/blog" }, robots: { index: false, follow: true } };
export default function Page() { return <LocalizedBlogFallback locale="en" />; }
