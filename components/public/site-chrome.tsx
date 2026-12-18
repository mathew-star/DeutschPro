import "@/components/landing/landing.css";
import "./public-theme.css";
import { LandingHeader } from "@/components/landing/landing-header";
import { LandingFooter } from "@/components/landing/landing-footer";
import { landingFontVariables } from "@/components/landing/fonts";
import { StreakReminder } from "@/components/public/streak-reminder";
import type { ReminderSection } from "@/lib/public/reminder";
import { cn } from "@/lib/utils";

/** Keep public navigation and branding aligned with the landing page. */
export function PublicHeader() {
  return (
    <div className={cn("lp sticky top-0 z-50", landingFontVariables)}>
      <LandingHeader />
    </div>
  );
}

/** `reminder` adds the daily calendar reminder above the footer, opening that section. */
export function PublicFooter({ reminder }: { reminder?: ReminderSection } = {}) {
  return (
    <>
      {reminder && (
        <div className="bg-[#FCFCFA] px-5 pb-10 sm:px-8">
          <div className="mx-auto max-w-3xl">
            <StreakReminder section={reminder} className="mt-0" />
          </div>
        </div>
      )}
      <div className={cn("lp", landingFontVariables)}>
        <LandingFooter />
      </div>
    </>
  );
}
