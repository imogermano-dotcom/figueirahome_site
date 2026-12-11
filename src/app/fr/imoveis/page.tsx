import type { PropertyFilters } from "@/lib/types";
import { PropertiesPage, propertiesMetadata } from "@/components/properties-page";

export const generateMetadata = () => propertiesMetadata("fr");

export default async function Page({ searchParams }: { searchParams: Promise<PropertyFilters> }) {
  return <PropertiesPage locale="fr" filters={await searchParams} />;
}
