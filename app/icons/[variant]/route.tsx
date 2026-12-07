import { ImageResponse } from "next/og";
import { t } from "@/lib/design/tokens";

const VARIANTS = {
  "192": { size: 192, padding: 0 },
  "512": { size: 512, padding: 0 },
  // Maskable icons get cropped to a circle on Android; keep the mark in the safe zone.
  maskable: { size: 512, padding: 0.2 },
} as const;

export function generateStaticParams() {
  return Object.keys(VARIANTS).map((variant) => ({ variant }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ variant: string }> }) {
  const { variant } = await params;
  const spec = VARIANTS[variant as keyof typeof VARIANTS];
  if (!spec) return new Response("Not found", { status: 404 });

  const { size, padding } = spec;
  const box = Math.round(size * (1 - padding * 2) * 0.72);
  const barHeight = Math.round(box * 0.18);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: t.paper,
        }}
      >
        <div
          style={{
            width: box,
            height: box,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: Math.round(box * 0.08),
          }}
        >
          <div style={{ width: Math.round(box * 0.72), height: barHeight, borderRadius: barHeight / 2, background: t.signal }} />
          <div style={{ width: Math.round(box * 0.72), height: barHeight, marginLeft: Math.round(box * 0.28), borderRadius: barHeight / 2, background: t.signal }} />
          <div style={{ width: Math.round(box * 0.5), height: barHeight, borderRadius: barHeight / 2, background: "#FF633D" }} />
        </div>
      </div>
    ),
    { width: size, height: size, headers: { "Cache-Control": "public, max-age=86400" } }
  );
}
