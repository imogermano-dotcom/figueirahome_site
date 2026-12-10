import { ContactPage, contactMetadata } from "@/components/contact-page";

export const generateMetadata = () => contactMetadata("pt");

export default function Page() {
  return <ContactPage locale="pt" />;
}
