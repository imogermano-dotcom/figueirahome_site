import { RecruitmentPage, recruitmentMetadata } from "@/components/recruitment-page";

export const generateMetadata = () => recruitmentMetadata("pt");

export default function Page() {
  return <RecruitmentPage locale="pt" />;
}
