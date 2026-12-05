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

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: t.ink,
        }}
      >
        <div
          style={{
            width: box,
            height: box,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: `${Math.max(4, Math.round(box * 0.05))}px solid ${t.signal}`,
            color: t.prose,
            fontSize: Math.round(box * 0.45),
            fontWeight: 700,
          }}
        >
          D.
        </div>
      </div>
    ),
    { width: size, height: size, headers: { "Cache-Control": "public, max-age=86400, immutable" } }
  );
}
