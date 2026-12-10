import { ContactPage, contactMetadata } from "@/components/contact-page";

export const generateMetadata = () => contactMetadata("en");

export default function Page() {
  return <ContactPage locale="en" />;
}
