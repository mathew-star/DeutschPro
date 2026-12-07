import type { Metadata } from "next";
import { DashboardContent } from "@/components/admin/dashboard-content";

export const metadata: Metadata = {
  title: "Dashboard | WortSchicht Admin",
};

export default function AdminDashboardPage() {
  return <DashboardContent />;
}
