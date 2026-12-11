import { BlogPage, blogMetadata } from "@/components/blog-page";

export const generateMetadata = () => blogMetadata("fr");

export default function Page() {
  return <BlogPage locale="fr" />;
}
