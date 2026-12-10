import { LangLayout, langMetadata } from "@/i18n/lang-route";

export const generateMetadata = () => langMetadata("fr");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <LangLayout locale="fr">{children}</LangLayout>;
}
