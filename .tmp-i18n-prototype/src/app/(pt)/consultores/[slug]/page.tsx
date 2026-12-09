import type { Metadata } from "next";
import { figueiraTeam } from "@/lib/team";
import { ConsultantPageContent } from "@/components/consultant-page-content";

function getMember(slug: string) {
  return figueiraTeam.find((member) => member.id === slug) || null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const member = getMember(slug);
  if (!member) return { title: "Consultor não encontrado" };

  return {
    title: member.name,
    description: `${member.name} — ${member.role} na Figueira Home, imobiliária na Figueira da Foz.`,
    alternates: { canonical: `/consultores/${slug}` }
  };
}

export default function ConsultantPage({ params }: { params:Promise<{slug:string}> }) { return <ConsultantPageContent params={params} />; }
