import { AboutPage, aboutMetadata } from "@/components/about-page";

export const generateMetadata = () => aboutMetadata("en");

export default function Page() {
  return <AboutPage locale="en" />;
}
