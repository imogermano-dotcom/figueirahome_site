/** Temporary prototype fallback until the reviewed translations are ready. */
export function LegalFallbackNotice({ locale }: { locale: "en" | "fr" }) {
  const message = locale === "en"
    ? "This policy is currently available in Portuguese. The wording is a draft and requires review before publication."
    : "Cette politique est actuellement disponible en portugais. Son texte est provisoire et doit être vérifié avant publication.";
  return <aside className="bg-[var(--offwhite)] pt-28"><p className="container rounded-md border border-[var(--border)] bg-white p-4" role="status">{message}</p></aside>;
}
