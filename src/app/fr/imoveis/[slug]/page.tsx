import { PropertyDetailPage, propertyMetadata } from "@/components/property-detail-page";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ ref?: string }> };

export async function generateMetadata({ params, searchParams }: Props) {
  const [{ slug }, { ref }] = await Promise.all([params, searchParams]);
  return propertyMetadata("fr", slug, ref);
}

export default async function Page({ params, searchParams }: Props) {
  const [{ slug }, { ref }] = await Promise.all([params, searchParams]);
  return <PropertyDetailPage locale="fr" slug={slug} reference={ref} />;
}
