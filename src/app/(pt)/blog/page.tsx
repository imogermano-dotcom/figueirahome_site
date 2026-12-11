import { BlogPage, blogMetadata } from "@/components/blog-page";

export const generateMetadata = () => blogMetadata("pt");

export default function Page() {
  return <BlogPage locale="pt" />;
}
