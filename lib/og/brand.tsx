import { t } from "@/lib/design/tokens";

/** WortSchicht's three-bar mark, as in the app icons (app/icons/[variant]/route.tsx). */
const ACCENT = "#FF633D";
/** Brighter brand blue for the "Schicht" half of the wordmark, readable on ink. */
const SCHICHT = "#5B78FF";

/** Mark + wordmark for share images (next/og ImageResponse), on the dark ink background. */
export function OgBrand() {
  const bar = 12;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
      <div
        style={{ width: 64, height: 64, display: "flex", flexDirection: "column", justifyContent: "center", gap: 6 }}
      >
        <div style={{ width: 46, height: bar, borderRadius: bar / 2, background: t.signal }} />
        <div style={{ width: 46, height: bar, marginLeft: 18, borderRadius: bar / 2, background: t.signal }} />
        <div style={{ width: 32, height: bar, borderRadius: bar / 2, background: ACCENT }} />
      </div>
      <div style={{ display: "flex", fontSize: 38, fontWeight: 700, letterSpacing: -0.5 }}>
        Wort<span style={{ color: SCHICHT, marginLeft: -2 }}>Schicht</span>
      </div>
    </div>
  );
}
