"use client";

import { useQuery } from "@tanstack/react-query";
import { getLevelFeedback } from "@/lib/admin/services";
import type { LevelFeedbackRating } from "@/lib/admin/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const LABEL: Record<LevelFeedbackRating, string> = {
  accurate: "About right",
  too_high: "Too high",
  too_low: "Too low",
};

/** Learner verdicts on their CEFR estimate, from the result page. */
export function LevelFeedbackCard() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["admin", "level-feedback"],
    queryFn: getLevelFeedback,
  });

  const total = data ? data.counts.accurate + data.counts.too_high + data.counts.too_low : 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Level feedback</CardTitle>
        <p className="text-xs text-muted-foreground">
          Learners&apos; answers to &ldquo;Was this level accurate?&rdquo; on the result page.
        </p>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Skeleton className="h-32 w-full" />
        ) : isError || !data ? (
          <p className="text-sm text-muted-foreground">
            Could not load feedback. If this is a new deploy, run <code>pnpm db:migrate</code>.
          </p>
        ) : total === 0 ? (
          <p className="text-sm text-muted-foreground">No feedback yet.</p>
        ) : (
          <div className="space-y-5">
            <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-3">
              {(Object.keys(LABEL) as LevelFeedbackRating[]).map((r) => (
                <div key={r} className="rounded-md border p-3">
                  <p className="text-xs text-muted-foreground">{LABEL[r]}</p>
                  <p className="text-2xl font-semibold">
                    {data.counts[r]}
                    <span className="ml-1 text-xs font-normal text-muted-foreground">
                      {Math.round((data.counts[r] / total) * 100)}%
                    </span>
                  </p>
                </div>
              ))}
            </div>
            <div className="mobile-card-table-shell overflow-x-auto">
              <table className="mobile-card-table w-full text-left text-sm">
                <thead className="text-xs text-muted-foreground">
                  <tr>
                    <th className="py-2 pr-3 font-medium">When</th>
                    <th className="py-2 pr-3 font-medium">Verdict</th>
                    <th className="py-2 pr-3 font-medium">Result</th>
                    <th className="py-2 pr-3 font-medium">Test</th>
                    <th className="py-2 font-medium">Comment</th>
                  </tr>
                </thead>
                <tbody>
                  {data.recent.map((f, i) => (
                    <tr key={i} className="border-t align-top">
                      <td data-label="When" className="py-2 pr-3 whitespace-nowrap text-muted-foreground">
                        {new Date(f.createdAt).toLocaleDateString()}
                      </td>
                      <td data-label="Verdict" className="py-2 pr-3 whitespace-nowrap">{LABEL[f.rating]}</td>
                      <td data-label="Result" className="py-2 pr-3 whitespace-nowrap">
                        {f.cefr ?? "—"}
                        {f.score !== null ? ` · ${f.score}%` : ""}
                      </td>
                      <td data-label="Test" className="py-2 pr-3 whitespace-nowrap text-muted-foreground">
                        {f.profession ?? "General"}
                        {f.difficulty ? ` · ${f.difficulty}` : ""}
                      </td>
                      <td data-label="Comment" className="py-2 break-words">{f.comment ?? ""}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
