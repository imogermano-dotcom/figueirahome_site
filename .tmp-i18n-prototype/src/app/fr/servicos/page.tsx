import type { Metadata } from "next";
import PageContent from "@/components/servicos/page-preview-fr";
export const metadata:Metadata = { title:"Services", alternates:{ canonical:"/servicos" }, robots:{ index:false, follow:true } };
export default function Page() { return <><aside className="bg-[var(--offwhite)] pt-28"><p role="status" className="container rounded-md border border-[var(--border)] bg-white p-4">Aperçu : traduction en cours. Certains contenus restent en portugais et toutes les traductions doivent être relues.</p></aside><div lang="pt-PT"><PageContent /></div></>; }
