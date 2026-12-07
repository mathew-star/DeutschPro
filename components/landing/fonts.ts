import { Onest } from "next/font/google";

// Loaded here rather than in the root layout so only the landing page pays for
// it; every other route keeps its current fonts.
const onest = Onest({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-onest", display: "swap" });

export const landingFontVariables = onest.variable;
