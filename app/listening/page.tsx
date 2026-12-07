import { PracticeIndexPage, practiceIndexMetadata } from "@/components/public/practice-pages";

export const metadata = practiceIndexMetadata("listening");

export default function ListeningIndexPage() {
  return <PracticeIndexPage mode="listening" />;
}
