import { ContactPage, contactMetadata } from "@/components/contact-page";

export const generateMetadata = () => contactMetadata("fr");

export default function Page() {
  return <ContactPage locale="fr" />;
}
