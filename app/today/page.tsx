import type { Metadata } from "next";
import { SITE_URL } from "@/lib/public/site-url";
import { DAILY_PATH } from "@/lib/public/daily";
import { BASICS_PATH } from "@/lib/public/basics";
import { getActiveProfessions } from "@/lib/public/content";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { PageHeader } from "@/components/public/page-header";
import { DailyHub } from "@/components/daily/daily-hub";
import { InstallAppCard } from "@/components/pwa/install-app";
import { landingFontVariables } from "@/components/landing/fonts";
import { cn } from "@/lib/utils";
import { Tx } from "@/components/site/tx";
import Link from "next/link";

// Static shell; the day's set and personal progress load in the browser from /api/daily.
// The profession list (for the picker) refreshes hourly.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Daily German practice: word of the day and 5-question challenge",
  description:
    "Five minutes of German a day: a new job word with der, die or das, five quick questions and your flashcard reviews. Free, no sign-up. Create an account to keep your streak on every phone.",
  alternates: { canonical: `${SITE_URL}${DAILY_PATH}` },
};

export default async function TodayPage() {
  const professions = (await getActiveProfessions()).map((p) => ({ id: p.id, name: p.nameEn, slug: p.slug }));

  return (
    <div className={cn("lp flex min-h-dvh flex-col", landingFontVariables)}>
      <PublicHeader />
      <main className="flex-1 bg-[#FCFCFA]">
        <PageHeader
          back={{ href: "/", label: <Tx en="Home" /> }}
          eyebrow={<Tx en="Daily practice · 5 minutes" />}
          title={<Tx en="Your German, a little every day" />}
          description={
            <Tx en="A new job word, five quick questions and the words you should review today. Everyone gets the same questions each day, so you can compare scores with friends." />
          }
        />
        <section className="px-5 sm:px-8 py-10 sm:py-12">
          <div className="max-w-3xl mx-auto">
            <DailyHub professions={professions} />
            <div className="mt-6 empty:hidden">
              <InstallAppCard />
            </div>
            <p className="mt-6 text-center text-[13px] text-[#686863]">
              <Tx en="New to German?" />{" "}
              <Link href={BASICS_PATH} className="font-semibold text-[#2546E8] underline-offset-2 hover:underline">
                <Tx en="Start with the alphabet and numbers" />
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
