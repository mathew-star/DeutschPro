"use client";

import { useQuery } from "@tanstack/react-query";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Activity,
  BarChart3,
  Briefcase,
  CalendarDays,
  CalendarRange,
  FileClock,
  FileCheck2,
  GraduationCap,
} from "lucide-react";
import { getDashboardMetrics, getAnalytics } from "@/lib/admin/services";
import { MetricCard, MetricCardSkeleton } from "@/components/admin/metric-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ChartTooltipContent } from "@/components/admin/chart-bits";

export function DashboardContent() {
  const metricsQuery = useQuery({
    queryKey: ["admin", "dashboard-metrics"],
    queryFn: getDashboardMetrics,
  });

  const analyticsQuery = useQuery({
    queryKey: ["admin", "analytics-preview"],
    queryFn: getAnalytics,
  });

  if (metricsQuery.isLoading || analyticsQuery.isLoading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Overview of platform activity.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <MetricCardSkeleton key={i} />
          ))}
        </div>
        <Skeleton className="h-80 w-full" />
      </div>
    );
  }

  if (metricsQuery.isError || analyticsQuery.isError) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <Card>
          <CardContent className="py-10 text-center text-sm text-muted-foreground">
            Could not load dashboard data. Please refresh and try again.
          </CardContent>
        </Card>
      </div>
    );
  }

  const metrics = metricsQuery.data!;
  const analytics = analyticsQuery.data!;
  const hasActivity = analytics.testsByDay.some(
    (d) => d.general > 0 || d.profession > 0
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Overview of platform activity across tests and community content.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard title="Tests Today" value={metrics.testsToday} icon={CalendarDays} />
        <MetricCard title="Tests This Week" value={metrics.testsThisWeek} icon={CalendarRange} />
        <MetricCard title="Tests This Month" value={metrics.testsThisMonth} icon={Activity} />
        <MetricCard title="Active Professions" value={metrics.activeProfessions} icon={Briefcase} />
        <MetricCard title="General Tests" value={metrics.generalTests} icon={GraduationCap} />
        <MetricCard title="Profession Tests" value={metrics.professionTests} icon={BarChart3} />
        <MetricCard title="Pending Posts" value={metrics.pendingBlogPosts} icon={FileClock} />
        <MetricCard title="Published Posts" value={metrics.publishedPosts} icon={FileCheck2} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Test Activity (Last 7 Days)</CardTitle>
        </CardHeader>
        <CardContent>
          {hasActivity ? (
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analytics.testsByDay}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" vertical={false} />
                  <XAxis dataKey="date" tickLine={false} axisLine={false} tick={{ fontSize: 12 }} />
                  <YAxis allowDecimals={false} tickLine={false} axisLine={false} tick={{ fontSize: 12 }} width={32} />
                  <Tooltip cursor={{ fill: "var(--muted)", opacity: 0.4 }} content={<ChartTooltipContent />} />
                  <Bar dataKey="general" stackId="a" fill="var(--chart-1)" name="General" />
                  <Bar dataKey="profession" stackId="a" fill="var(--chart-2)" name="Profession" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="flex h-72 flex-col items-center justify-center gap-2 text-center">
              <span className="flex size-12 items-center justify-center rounded-full bg-muted">
                <Activity className="size-6 text-muted-foreground" />
              </span>
              <p className="text-sm font-medium">No test activity yet</p>
              <p className="max-w-xs text-xs text-muted-foreground">
                Once users start taking tests, daily activity will appear here.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
