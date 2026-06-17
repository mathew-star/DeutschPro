import type { Metadata } from "next";
import { VocabularyManager } from "@/components/admin/vocabulary-manager";

export const metadata: Metadata = {
  title: "Vocabulary | DeutschPro Admin",
};

export default function AdminVocabularyPage() {
  return <VocabularyManager />;
}
