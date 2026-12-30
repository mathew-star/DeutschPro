import { ExamGuideView, examGuideMetadata } from "@/components/public/exam/exam-guide-view";
import { examGuide } from "@/lib/public/exam/guides";

const guide = examGuide("pflege");

export const metadata = examGuideMetadata(guide);

export default function PflegeGuidePage() {
  return <ExamGuideView guide={guide} />;
}
