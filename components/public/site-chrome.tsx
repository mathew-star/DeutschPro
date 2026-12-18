import "@/components/landing/landing.css";
import "./public-theme.css";
import { LandingHeader } from "@/components/landing/landing-header";
import { LandingFooter } from "@/components/landing/landing-footer";
import { landingFontVariables } from "@/components/landing/fonts";
import { cn } from "@/lib/utils";

/** Keep public navigation and branding aligned with the landing page. */
export function PublicHeader() {
  return (
    <div className={cn("lp sticky top-0 z-50", landingFontVariables)}>
      <LandingHeader />
    </div>
  );
}

export function PublicFooter() {
  return (
    <div className={cn("lp", landingFontVariables)}>
      <LandingFooter />
    </div>
  );
}
