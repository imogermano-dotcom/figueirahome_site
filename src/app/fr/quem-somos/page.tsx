import { AboutPage, aboutMetadata } from "@/components/about-page";

export const generateMetadata = () => aboutMetadata("fr");

export default function Page() {
  return <AboutPage locale="fr" />;
}
