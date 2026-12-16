import type { Metadata } from "next";
import { GeneralVocabRoute, generalVocabMetadata } from "@/app/vocabulary/_lib/vocab-routes";

// Content only changes through the admin panel, whose actions revalidate these
// pages on demand; the hourly window is just a safety net.
export const revalidate = 3600;

export function generateMetadata(): Promise<Metadata> {
  return generalVocabMetadata(1);
}

export default function GeneralVocabularyPage() {
  return <GeneralVocabRoute page={1} />;
}
