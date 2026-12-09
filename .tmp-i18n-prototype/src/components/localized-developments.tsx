import english from "@/content/site-translations/empreendimentos-en.json";
import french from "@/content/site-translations/empreendimentos-fr.json";
import { VideoFooter } from "@/components/video-footer";

export function LocalizedDevelopments({ locale }: { locale: "en" | "fr" }) {
  const draft = locale === "en" ? english : french;
  const notice = locale === "en" ? "This page is a translation draft awaiting review." : "Cette page est une traduction provisoire en attente de révision.";
  return <><main className="container pt-28 pb-16"><p className="mb-6 rounded-md border border-[var(--border)] p-4" role="status">{notice}</p><h1 className="section-title">{draft.segments[0].text}</h1><p className="mt-4 max-w-2xl leading-8 text-[var(--muted)]">{draft.segments[1].text}</p></main><VideoFooter /></>;
}
