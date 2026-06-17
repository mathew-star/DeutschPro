// ═══════════════════════════════════════════════════════════════════════════
// DESIGN TOKENS — "Prüfprotokoll" system
// Shared by the public landing, vocabulary, and test pages so the whole
// visitor-facing surface speaks one visual language. The admin panel uses the
// separate shadcn token set and is intentionally unaffected.
// ═══════════════════════════════════════════════════════════════════════════
export const t = {
  ink: "#15171B",
  inkRaised: "#1D2025",
  paper: "#EFEAE0",
  paperRaised: "#E4DCC7",
  signal: "#D9481E",
  signalDark: "#AD3A15",
  cobalt: "#2A4470",
  moss: "#4C7A5E",
  ochre: "#B9842D",
  graphite: "#6F6C61",
  fog: "#A6A296",
  prose: "#F4F1E9",
  line: "rgba(21,23,27,0.14)",
  lineOnInk: "rgba(244,241,233,0.14)",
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
