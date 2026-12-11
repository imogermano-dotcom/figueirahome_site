import { PropertyDetailPage, propertyMetadata } from "@/components/property-detail-page";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ ref?: string }> };

export async function generateMetadata({ params, searchParams }: Props) {
  const [{ slug }, { ref }] = await Promise.all([params, searchParams]);
  return propertyMetadata("pt", slug, ref);
}

export default async function Page({ params, searchParams }: Props) {
  const [{ slug }, { ref }] = await Promise.all([params, searchParams]);
  return <PropertyDetailPage locale="pt" slug={slug} reference={ref} />;
}
