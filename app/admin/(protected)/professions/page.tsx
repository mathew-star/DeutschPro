import type { Metadata } from "next";
import { ProfessionsManager } from "@/components/admin/professions-manager";

export const metadata: Metadata = {
  title: "Professions | DeutschPro Admin",
};

export default function AdminProfessionsPage() {
  return <ProfessionsManager />;
}
