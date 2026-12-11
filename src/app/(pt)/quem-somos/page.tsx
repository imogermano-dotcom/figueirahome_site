import { AboutPage, aboutMetadata } from "@/components/about-page";

export const generateMetadata = () => aboutMetadata("pt");

export default function Page() {
  return <AboutPage locale="pt" />;
}
