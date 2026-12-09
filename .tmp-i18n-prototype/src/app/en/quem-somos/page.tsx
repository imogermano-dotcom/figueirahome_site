import type { Metadata } from "next";
import { AboutPageContent } from "@/components/about-page-content";
export const metadata:Metadata = { title:"About us", alternates:{ canonical:"/quem-somos" }, robots:{ index:false, follow:true } };
export default function Page() { return <AboutPageContent locale="en" />; }
