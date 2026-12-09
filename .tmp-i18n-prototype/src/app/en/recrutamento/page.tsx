import type { Metadata } from "next";
import { LocalizedRecruitmentPage } from "@/components/localized-recruitment-page";
export const metadata:Metadata = { title:"Careers", robots:{ index:false, follow:true } };
export default function Page() { return <LocalizedRecruitmentPage locale="en" />; }
