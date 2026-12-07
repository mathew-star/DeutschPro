import type { Metadata } from "next";
import { AnalyticsCharts } from "@/components/admin/analytics-charts";
import { LevelFeedbackCard } from "@/components/admin/level-feedback-card";

export const metadata: Metadata = {
  title: "Analytics | WortSchicht Admin",
};

export default function AdminAnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Analytics</h1>
        <p className="text-sm text-muted-foreground">
          Live platform metrics from test sessions and community activity.
        </p>
      </div>
      <AnalyticsCharts />
      <LevelFeedbackCard />
    </div>
  );
}
