import type { ReactNode } from "react";
import { Scale } from "lucide-react";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { ReadingHero } from "@/components/public/reading-hero";
import { landingFontVariables } from "@/components/landing/fonts";
import { LEGAL_UPDATED, OPERATORS } from "@/lib/public/legal";
import { cn } from "@/lib/utils";

export interface LegalSection {
  title: string;
  body: ReactNode;
}

/** Shared layout for the Impressum and the privacy policy: plain text, one section per heading. */
export function LegalPage({
  eyebrow,
  title,
  subtitle,
  sections,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  sections: readonly LegalSection[];
}) {
  return (
    <div className={cn("lp flex min-h-screen flex-col", landingFontVariables)}>
      <PublicHeader />
      <main className="flex-1 bg-[#FCFCFA]">
        <ReadingHero
          back={{ href: "/", label: "Home" }}
          eyebrow={eyebrow}
          accent="#2546E8"
          icon={<Scale size={24} />}
          title={title}
          subtitle={subtitle}
        />
        <section className="px-5 sm:px-8 py-10 sm:py-12">
          <div className="max-w-3xl mx-auto grid gap-9">
            {sections.map((s) => (
              <div key={s.title}>
                <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#191919]">{s.title}</h2>
                <div className="legal-body mt-3 grid gap-3 text-[16px] leading-relaxed text-[#4A4A46] [&_a]:font-semibold [&_a]:text-[#2546E8] [&_a]:underline [&_a]:underline-offset-2 [&_ul]:grid [&_ul]:gap-1.5 [&_ul]:list-disc [&_ul]:pl-5">
                  {s.body}
                </div>
              </div>
            ))}
            <p className="text-[14px] text-[#686863]">Last updated: {LEGAL_UPDATED}</p>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}

/** Names and postal addresses of the operators, as required in the Impressum. */
export function OperatorAddresses() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {OPERATORS.map((o) => (
        <p key={o.name}>
          <span className="font-semibold text-[#191919]">{o.name}</span>
          {o.address.map((line) => (
            <span key={line}>
              <br />
              {line}
            </span>
          ))}
        </p>
      ))}
    </div>
  );
}
