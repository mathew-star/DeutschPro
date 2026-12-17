// ═══════════════════════════════════════════════════════════════════════════
// DESIGN TOKENS — WortSchicht public palette
// Shared by the public landing, vocabulary, and test pages so the whole
// visitor-facing surface speaks one visual language. The admin panel uses the
// separate shadcn token set and is intentionally unaffected.
// ═══════════════════════════════════════════════════════════════════════════
export const t = {
  ink: "#191919",
  inkRaised: "#242424",
  paper: "#FCFCFA",
  paperRaised: "#F5F5F1",
  signal: "#2546E8",
  signalDark: "#1C3AD2",
  signalOnInk: "#B8C5FF",
  cobalt: "#2546E8",
  moss: "#26744B",
  ochre: "#A56518",
  graphite: "#686863",
  /** Secondary text on paper: intros and descriptions (AA at 16px). */
  inkMuted: "#4A4A46",
  /** Opaque hairline for dividers and chip borders on paper. */
  hairline: "#EAEAE5",
  fog: "#B8B8B3",
  prose: "#FFFFFF",
  error: "#C42B1C",
  line: "rgba(25,25,25,0.12)",
  lineOnInk: "rgba(255,255,255,0.16)",
} as const;

export type CategoryKey =
  | "healthcare"
  | "trades"
  | "engineering"
  | "services"
  | "other";

export const CATEGORY_COLOR: Record<CategoryKey, string> = {
  healthcare: t.cobalt,
  trades: t.signal,
  engineering: t.moss,
  services: t.ochre,
  other: t.graphite,
};

export const CATEGORY_LABEL: Record<CategoryKey, string> = {
  healthcare: "Healthcare",
  trades: "Trades",
  engineering: "Engineering",
  services: "Services",
  other: "Other",
};

export const CEFR_SCALE = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;
