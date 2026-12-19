import type { Metadata } from "next";
import { DailyManager } from "@/components/admin/daily-manager";

export const metadata: Metadata = {
  title: "Daily Practice",
};

export default function AdminDailyPage() {
  return <DailyManager />;
}
