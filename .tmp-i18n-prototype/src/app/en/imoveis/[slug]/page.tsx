import type { Metadata } from "next";
import { LocalizedPropertyDetail } from "@/components/localized-property-detail";
export const metadata: Metadata = { title: "Property", robots: { index: false, follow: true } };
export default async function Page({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ ref?: string }> }) {
  const [{ slug }, { ref }] = await Promise.all([params, searchParams]);
  return <LocalizedPropertyDetail locale="en" slug={slug} reference={ref} />;
}
