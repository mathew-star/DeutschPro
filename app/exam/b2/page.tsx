import { ExamGuideView, examGuideMetadata } from "@/components/public/exam/exam-guide-view";
import { examGuide } from "@/lib/public/exam/guides";

const guide = examGuide("b2");

export const metadata = examGuideMetadata(guide);

export default function B2GuidePage() {
  return <ExamGuideView guide={guide} />;
}
