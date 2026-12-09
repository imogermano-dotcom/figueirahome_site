import type { Metadata } from "next";
import { ConsultantPageContent } from "@/components/consultant-page-content";
import { figueiraTeam } from "@/lib/team";
export async function generateMetadata({ params }: { params:Promise<{ slug:string }> }):Promise<Metadata> {
  const { slug } = await params;
  const member = figueiraTeam.find((item) => item.id === slug);
  return { title:member?.name ?? "Conseiller immobilier", ...(member ? { alternates:{ canonical:`/consultores/${member.id}` } } : {}), robots:{ index:false, follow:true } };
}
export default function Page({ params }: { params:Promise<{ slug:string }> }) { return <ConsultantPageContent params={params} locale="fr" />; }
