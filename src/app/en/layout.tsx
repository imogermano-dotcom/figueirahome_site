import { LangLayout, langMetadata } from "@/i18n/lang-route";

export const generateMetadata = () => langMetadata("en");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <LangLayout locale="en">{children}</LangLayout>;
}
