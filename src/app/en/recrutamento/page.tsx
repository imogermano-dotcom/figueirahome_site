import { RecruitmentPage, recruitmentMetadata } from "@/components/recruitment-page";

export const generateMetadata = () => recruitmentMetadata("en");

export default function Page() {
  return <RecruitmentPage locale="en" />;
}
