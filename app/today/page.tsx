import type { Metadata } from "next";
import { Flame } from "lucide-react";
import { SITE_URL } from "@/lib/public/site-url";
import { DAILY_PATH } from "@/lib/public/daily";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { ReadingHero } from "@/components/public/reading-hero";
import { DailyHub } from "@/components/public/daily-hub";
import { landingFontVariables } from "@/components/landing/fonts";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { BASICS_PATH } from "@/lib/public/basics";

export const metadata: Metadata = {
  title: "Daily German practice: word of the day and 5-question challenge",
  description:
    "Five minutes of German a day: a new job word with der, die or das, five quick questions and your flashcard reviews. Keep your streak going. Free, no sign-up.",
  alternates: { canonical: `${SITE_URL}${DAILY_PATH}` },
};

export default function TodayPage() {
  return (
    <div className={cn("lp flex min-h-screen flex-col", landingFontVariables)}>
      <PublicHeader />
      <main className="flex-1 bg-[#FCFCFA]">
        <ReadingHero
          back={{ href: "/", label: "Home" }}
          eyebrow="Daily practice · 5 minutes"
          accent="#2546E8"
          icon={<Flame size={24} />}
          title="Your German, a little every day"
          subtitle="A new job word, five quick questions and the words you should review today. Everyone gets the same questions each day, so you can compare scores with friends."
        />
        <section className="px-5 sm:px-8 py-10 sm:py-12">
          <div className="max-w-3xl mx-auto">
            <DailyHub />
            <p className="mt-6 text-center text-[12px] text-[#8A8A84]">
              Your streak is saved in this browser. Use the same phone and browser each day to keep it.
            </p>
            <p className="mt-2 text-center text-[13px] text-[#686863]">
              New to German?{" "}
              <Link href={BASICS_PATH} className="font-semibold text-[#2546E8] underline-offset-2 hover:underline">
                Start with the alphabet and numbers
              </Link>
              .
            </p>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
