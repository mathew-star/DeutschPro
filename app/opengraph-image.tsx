import { ImageResponse } from "next/og";
import { t } from "@/lib/design/tokens";
import { OgBrand } from "@/lib/og/brand";
import { SITE_NAME } from "@/lib/public/seo";

// Keep in sync with DEFAULT_OG_IMAGE in lib/public/seo.ts.
export const alt = `${SITE_NAME}: free German tests and job vocabulary for skilled workers`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Default preview card for every page that doesn't ship its own (Twitter falls
 * back to it too). Static, so it is rendered once at build and served from the CDN.
 */
export default function Image() {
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
        <OgBrand />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>
            German for the job
          </div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, color: t.signal }}>
            you&apos;re moving to.
          </div>
          <div style={{ fontSize: 32, color: t.fog, marginTop: 28 }}>
            Level tests · B1 mock exam · Vocabulary for 15 professions
          </div>
        </div>
        <div style={{ fontSize: 28, color: t.fog }}>Free · No sign-up</div>
      </div>
    ),
    size
  );
}
