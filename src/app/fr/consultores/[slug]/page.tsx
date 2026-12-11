import { ConsultantPage, consultantMetadata } from "@/components/consultant-page";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return consultantMetadata("fr", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <ConsultantPage locale="fr" slug={(await params).slug} />;
}
