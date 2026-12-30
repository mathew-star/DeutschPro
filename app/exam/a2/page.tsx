import { ExamGuideView, examGuideMetadata } from "@/components/public/exam/exam-guide-view";
import { examGuide } from "@/lib/public/exam/guides";

const guide = examGuide("a2");

export const metadata = examGuideMetadata(guide);

export default function A2GuidePage() {
  return <ExamGuideView guide={guide} />;
}
