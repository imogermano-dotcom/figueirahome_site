import type { Metadata } from "next";
import PageContent from "@/components/servicos/page-preview-en";
export const metadata:Metadata = { title:"Services", alternates:{ canonical:"/servicos" }, robots:{ index:false, follow:true } };
export default function Page() { return <><aside className="bg-[var(--offwhite)] pt-28"><p role="status" className="container rounded-md border border-[var(--border)] bg-white p-4">Preview: translation in progress. Some content remains in Portuguese and all translations require review.</p></aside><div lang="pt-PT"><PageContent /></div></>; }
