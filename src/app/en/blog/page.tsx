import { BlogPage, blogMetadata } from "@/components/blog-page";

export const generateMetadata = () => blogMetadata("en");

export default function Page() {
  return <BlogPage locale="en" />;
}
