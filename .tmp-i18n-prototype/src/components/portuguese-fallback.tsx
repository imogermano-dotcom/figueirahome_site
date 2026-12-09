/** Temporary prototype fallback. Never marks Portuguese copy as translated. */
export function PortugueseFallback({ locale, children }: { locale:"en" | "fr"; children:React.ReactNode }) {
  const notice = locale === "en"
    ? "This page is currently available in Portuguese. Some links may open the Portuguese version."
    : "Cette page est actuellement disponible en portugais. Certains liens peuvent ouvrir la version portugaise.";
  const sample = !process.env.NEXT_PUBLIC_SUPABASE_URL || !(process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  return <><aside className="bg-[var(--offwhite)] pt-28"><p role="status" className="container rounded-md border border-[var(--border)] bg-white p-4">{notice}{sample && <> {locale === "en" ? "Any properties shown in this local preview are examples." : "Les biens affichés dans cet aperçu local sont des exemples."}</>}</p></aside><div lang="pt-PT">{children}</div></>;
}
