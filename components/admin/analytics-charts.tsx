"use client";

import { useQuery } from "@tanstack/react-query";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { FileText, Star, ThumbsUp, Clock } from "lucide-react";
import { getAnalytics } from "@/lib/admin/services";
import { MetricCard, MetricCardSkeleton } from "@/components/admin/metric-card";
import { ChartTooltipContent } from "@/components/admin/chart-bits";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

function ChartEmpty({ message }: { message: string }) {
  return (
    <div className="flex h-72 flex-col items-center justify-center gap-1 text-center">
      <p className="text-sm font-medium">No data yet</p>
      <p className="max-w-xs text-xs text-muted-foreground">{message}</p>
    </div>
  );
}

export function AnalyticsCharts() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["admin", "analytics"],
    queryFn: getAnalytics,
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <MetricCardSkeleton key={i} />
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <Skeleton className="h-80 w-full" />
          <Skeleton className="h-80 w-full" />
        </div>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <Card>
        <CardContent className="py-10 text-center text-sm text-muted-foreground">
          Could not load analytics. Please refresh and try again.
        </CardContent>
      </Card>
    );
  }

  const hasActivity = data.testsByDay.some(
    (d) => d.general > 0 || d.profession > 0
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard title="Total Posts" value={data.blogMetrics.totalPosts} icon={FileText} />
        <MetricCard title="Pending Review" value={data.blogMetrics.pendingPosts} icon={Clock} />
        <MetricCard title="Featured Posts" value={data.blogMetrics.featuredPosts} icon={Star} />
        <MetricCard title="Total Upvotes" value={data.blogMetrics.totalUpvotes.toLocaleString()} icon={ThumbsUp} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Tests by Day</CardTitle>
          </CardHeader>
          <CardContent>
            {hasActivity ? (
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data.testsByDay}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" vertical={false} />
                    <XAxis dataKey="date" tickLine={false} axisLine={false} tick={{ fontSize: 12 }} />
                    <YAxis allowDecimals={false} tickLine={false} axisLine={false} tick={{ fontSize: 12 }} width={32} />
                    <Tooltip content={<ChartTooltipContent />} />
                    <Line type="monotone" dataKey="general" stroke="var(--chart-1)" name="General" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="profession" stroke="var(--chart-2)" name="Profession" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <ChartEmpty message="Daily test volume will appear once users complete tests." />
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Popular Professions</CardTitle>
          </CardHeader>
          <CardContent>
            {data.popularProfessions.length > 0 ? (
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.popularProfessions} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" horizontal={false} />
                    <XAxis type="number" allowDecimals={false} tickLine={false} axisLine={false} tick={{ fontSize: 12 }} />
                    <YAxis type="category" dataKey="name" width={96} tickLine={false} axisLine={false} tick={{ fontSize: 12 }} />
                    <Tooltip cursor={{ fill: "var(--muted)", opacity: 0.4 }} content={<ChartTooltipContent />} />
                    <Bar dataKey="count" fill="var(--chart-3)" name="Tests" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <ChartEmpty message="Profession test popularity will rank here over time." />
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Average Scores by CEFR Level</CardTitle>
        </CardHeader>
        <CardContent>
          {data.averageScoresByLevel.length > 0 ? (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.averageScoresByLevel}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" vertical={false} />
                  <XAxis dataKey="level" tickLine={false} axisLine={false} tick={{ fontSize: 12 }} />
                  <YAxis domain={[0, 100]} tickLine={false} axisLine={false} tick={{ fontSize: 12 }} width={32} />
                  <Tooltip cursor={{ fill: "var(--muted)", opacity: 0.4 }} content={<ChartTooltipContent />} />
                  <Bar dataKey="score" fill="var(--chart-4)" name="Avg score" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <ChartEmpty message="Average scores will populate as users complete graded tests." />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
