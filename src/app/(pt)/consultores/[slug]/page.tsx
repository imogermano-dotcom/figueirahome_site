import { ConsultantPage, consultantMetadata } from "@/components/consultant-page";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return consultantMetadata("pt", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <ConsultantPage locale="pt" slug={(await params).slug} />;
}
