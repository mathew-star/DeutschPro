import type { Metadata } from "next";
import { QuestionsManager } from "@/components/admin/questions-manager";

export const metadata: Metadata = {
  title: "Question Bank | WortSchicht Admin",
};

export default function AdminQuestionsPage() {
  return <QuestionsManager />;
}
