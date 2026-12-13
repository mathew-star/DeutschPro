import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Users } from "lucide-react";
import { SITE_URL } from "@/lib/public/site-url";
import { ABOUT_PATH, FOUNDERS, OFFERS } from "@/lib/public/about";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { ReadingHero } from "@/components/public/reading-hero";
import { landingFontVariables } from "@/components/landing/fonts";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About WortSchicht: free German practice for people who came to work",
  description:
    "WortSchicht is free German practice for people moving to Germany for work: nurses, carers, electricians, mechanics and Ausbildung learners. Founded by Jerin Joseph Sebastian and Mathew Joseph.",
  alternates: { canonical: `${SITE_URL}${ABOUT_PATH}` },
};

const card = "rounded-2xl border border-[#EAEAE5] bg-white p-6 shadow-[0_1px_2px_rgba(25,25,25,0.04)]";

export default function AboutPage() {
  return (
    <div className={cn("lp flex min-h-screen flex-col", landingFontVariables)}>
      <PublicHeader />
      <main className="flex-1 bg-[#FCFCFA]">
        <ReadingHero
          back={{ href: "/", label: "Home" }}
          eyebrow="About us"
          accent="#2546E8"
          icon={<Users size={24} />}
          title="German for the people who came to work"
          subtitle="WortSchicht is free German practice for people building a working life in Germany: nurses, carers, electricians, mechanics and Ausbildung learners."
        />

        <section className="px-5 sm:px-8 py-10 sm:py-12">
          <div className="max-w-3xl mx-auto grid gap-10">
            <div>
              <h2 className="text-[22px] font-bold tracking-[-0.02em] text-[#191919]">Why we built WortSchicht</h2>
              <div className="mt-3 grid gap-3 text-[16px] leading-relaxed text-[#4A4A46]">
                <p>
                  Moving to Germany for work means learning German fast, and not just textbook German. You need the
                  words you hear on your shift: at the handover, with patients, with your boss, on the phone.
                </p>
                <p>
                  Most courses are expensive or too general. So we started building the practice we wanted: short daily
                  exercises, the vocabulary of real jobs, B1-style tests and pronunciation help, free and without a
                  sign-up.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-[22px] font-bold tracking-[-0.02em] text-[#191919]">Founders</h2>
              <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                {FOUNDERS.map((f) => (
                  <li key={f.name} className={cn(card, "flex items-center gap-4")}>
                    <span
                      aria-hidden
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-[20px] font-bold text-white"
                      style={{ background: f.color }}
                    >
                      {f.initials}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[18px] font-bold tracking-[-0.01em] text-[#191919]">{f.name}</p>
                      <p className="text-[14px] text-[#686863]">{f.role}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-[22px] font-bold tracking-[-0.02em] text-[#191919]">What you can do here</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {OFFERS.map((o) => (
                  <li key={o.href}>
                    <Link
                      href={o.href}
                      className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-[#EAEAE5] bg-white p-5 transition-all hover:border-[#D6D6CF] hover:shadow-[0_10px_28px_-10px_rgba(25,25,25,0.12)]"
                    >
                      <span>
                        <span className="block text-[16px] font-bold text-[#191919]">{o.label}</span>
                        <span className="block text-[14px] text-[#686863]">{o.description}</span>
                      </span>
                      <ArrowRight
                        size={18}
                        className="shrink-0 text-[#2546E8] transition-transform group-hover:translate-x-1"
                        aria-hidden
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className={cn(card, "bg-[#EFF2FE] border-[#DCE3FC]")}>
              <p className="text-[18px] font-bold text-[#191919]">Free to use</p>
              <p className="mt-1 text-[15px] leading-relaxed text-[#4A4A46]">
                Most of WortSchicht works without an account. Have a story about learning German for your job?{" "}
                <Link href="/blog/write" className="font-semibold text-[#2546E8] underline underline-offset-2">
                  Share it with others
                </Link>
                .
              </p>
            </div>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
