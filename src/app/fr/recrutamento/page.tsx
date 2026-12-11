import { RecruitmentPage, recruitmentMetadata } from "@/components/recruitment-page";

export const generateMetadata = () => recruitmentMetadata("fr");

export default function Page() {
  return <RecruitmentPage locale="fr" />;
}
