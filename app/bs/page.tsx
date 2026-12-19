import type { Metadata } from "next";
import { LandingView } from "@/components/landing/landing-view";
import { landingMetadata } from "@/lib/public/landing-seo";

export const revalidate = 3600;

export const metadata: Metadata = landingMetadata("bs");

/** The homepage in the "bs" site language, rendered in it on the server. */
export default function LandingPageBs() {
  return <LandingView lang="bs" />;
}
