import type { CSSProperties } from "react";
import { t } from "@/lib/design/tokens";

/**
 * Shared styles for the reading, listening and mock exam pages, matching the
 * WortSchicht look: light surfaces, rounded corners, blue for results.
 */
export const TINT = "#EEF2FF";

/** Blue result / status panel. */
export const PANEL: CSSProperties = { background: t.signal, color: t.prose, borderRadius: 20 };
/** Secondary text on the blue panel. */
export const PANEL_MUTED = "#DCE3FF";
/** Outline button placed on the blue panel. */
export const PANEL_BUTTON: CSSProperties = {
  background: "rgba(255,255,255,0.14)",
  color: t.prose,
  border: "1px solid rgba(255,255,255,0.4)",
};
/** White outline button on light backgrounds. */
export const SECONDARY_BUTTON: CSSProperties = { background: "#FFFFFF", color: t.ink, border: `1px solid ${t.line}` };
/** Sticky bottom bar used while a timed part is running. */
export const BOTTOM_BAR: CSSProperties = {
  background: "rgba(252,252,250,0.96)",
  borderTop: `1px solid ${t.line}`,
  backdropFilter: "blur(12px)",
};
