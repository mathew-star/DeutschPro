import type { Metadata } from "next";
import { GeneralVocabRoute, generalVocabMetadata } from "@/app/vocabulary/_lib/vocab-routes";

export const revalidate = 60;

export function generateMetadata(): Promise<Metadata> {
  return generalVocabMetadata(1);
}

export default function GeneralVocabularyPage() {
  return <GeneralVocabRoute page={1} />;
}
