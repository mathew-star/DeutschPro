import { PracticeIndexPage, practiceIndexMetadata } from "@/components/public/practice-pages";

export const metadata = practiceIndexMetadata("reading");

export default function ReadingIndexPage() {
  return <PracticeIndexPage mode="reading" />;
}
