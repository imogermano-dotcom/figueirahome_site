import type { Metadata } from "next";
import { LocalizedDevelopments } from "@/components/localized-developments";
export const metadata:Metadata = { title:"Programmes immobiliers", alternates:{ canonical:"/empreendimentos" }, robots:{ index:false, follow:true } };
export default function Page() { return <LocalizedDevelopments locale="fr" />; }
