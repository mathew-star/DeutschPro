import { ImageResponse } from "next/og";
import { getSessionResult } from "@/lib/public/test-service";
import { t } from "@/lib/design/tokens";
import { levelBoundNote } from "@/lib/public/test-config";

export const alt = "WortSchicht German test result";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const LEVEL_LABEL: Record<string, string> = {
  A1: "Beginner",
  A2: "Elementary",
  B1: "Intermediate",
  B2: "Upper intermediate",
  C1: "Advanced",
  C2: "Mastery",
};

/** Preview card shown when a result link is shared in chats or social media. */
export default async function Image({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const view = await getSessionResult(token);
  const level = view?.result.cefrEstimate ?? "?";
  const suffix = view ? levelBoundNote(view.result.cefrEstimate, view.result.levelBound)?.suffix : undefined;
  const test =
    view?.testType === "profession" && view.professionName
      ? `${view.professionName} German test`
      : "General German test";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: t.ink,
          color: t.prose,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              border: `3px solid ${t.signal}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            D.
          </div>
          <div style={{ fontSize: 34, fontWeight: 700 }}>WortSchicht</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 34, color: t.fog }}>{test}</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 28, marginTop: 8 }}>
            <div style={{ fontSize: 200, fontWeight: 800, color: t.signal, lineHeight: 1 }}>{level}</div>
            <div style={{ fontSize: 48, fontWeight: 600 }}>
              {suffix ? `${suffix} · ${LEVEL_LABEL[level] ?? "German level"}` : (LEVEL_LABEL[level] ?? "German level")}
            </div>
          </div>
          {view ? (
            <div style={{ fontSize: 32, color: t.fog, marginTop: 16 }}>
              {`${view.result.scorePercent}% · ${view.result.correctCount}/${view.result.totalCount} correct`}
            </div>
          ) : null}
        </div>
        <div style={{ fontSize: 28, color: t.fog }}>Free German tests for skilled workers · no sign-up</div>
      </div>
    ),
    size
  );
}
