import { UntranslatedPage } from "@/i18n/lang-route";

export function generateStaticParams() {
  return [{ rest: [] }];
}

export default async function Page({ params }: { params: Promise<{ rest?: string[] }> }) {
  return <UntranslatedPage locale="en" rest={(await params).rest} />;
}
