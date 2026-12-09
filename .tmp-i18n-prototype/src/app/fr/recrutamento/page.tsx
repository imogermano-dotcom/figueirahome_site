import type { Metadata } from "next";
import { LocalizedRecruitmentPage } from "@/components/localized-recruitment-page";
export const metadata:Metadata = { title:"Recrutement", robots:{ index:false, follow:true } };
export default function Page() { return <LocalizedRecruitmentPage locale="fr" />; }
