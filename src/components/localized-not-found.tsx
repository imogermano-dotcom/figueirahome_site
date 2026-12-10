"use client";

import Link from "next/link";
import { useChrome } from "@/components/site-chrome";
import { localizedPath } from "@/lib/i18n";

// 404 dentro de /en e /fr (textos do dicionário do layout).
export default function LocalizedNotFound() {
  const { locale, t } = useChrome();
  return (
    <main className="container pt-32 pb-20">
      <h1 className="section-title">{t.notFound.title}</h1>
      <p className="mt-4 text-[var(--muted)]">{t.notFound.body}</p>
      <Link prefetch={false} href={localizedPath("/imoveis", locale)} className="btn btn-primary mt-8">{t.notFound.cta}</Link>
    </main>
  );
}
