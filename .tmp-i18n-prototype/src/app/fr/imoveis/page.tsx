import type { Metadata } from "next";
import type { PropertyFilters } from "@/lib/types";
import { LocalizedPropertyList } from "@/components/localized-property-list";
export const metadata: Metadata = { title:"Biens immobiliers", robots:{ index:false, follow:true } };
export default async function Page({ searchParams }: { searchParams: Promise<PropertyFilters> }) { return <LocalizedPropertyList locale="fr" filters={await searchParams} />; }
