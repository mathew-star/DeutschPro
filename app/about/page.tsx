import type { Metadata } from "next";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  CalendarCheck,
  ClipboardCheck,
  GraduationCap,
  HandCoins,
  Hash,
  Mic,
  ShieldCheck,
  UserRoundCheck,
} from "lucide-react";
import { SITE_URL } from "@/lib/public/site-url";
import { SITE_NAME } from "@/lib/public/seo";
import { ABOUT_PATH, FOUNDERS, OFFERS } from "@/lib/public/about";
import { getContentTotals } from "@/lib/public/content";
import { serializeJsonLd } from "@/lib/security/json-ld";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { PageHeader, ReadingChip } from "@/components/public/page-header";
import { ContactCard, FounderNote } from "@/components/landing/founder-note";
import { landingFontVariables } from "@/components/landing/fonts";
import { cn } from "@/lib/utils";
import { Tx, TxAny } from "@/components/site/tx";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "About us: German practice for people who came to work",
  description:
    "WortSchicht is free German practice for people moving to Germany for work: nurses, carers, electricians, mechanics and Ausbildung learners. Founded by Jerin Joseph Sebastian and Mathew Joseph.",
  alternates: { canonical: `${SITE_URL}${ABOUT_PATH}` },
};

const PRINCIPLES = [
  {
    icon: HandCoins,
    title: "Free to use",
    body: "Level tests, job vocabulary, daily practice and the B1 mock exam cost nothing.",
  },
  {
    icon: UserRoundCheck,
    title: "No sign-up to practise",
    body: "Take a test or study words without an account. Sign in only to keep progress across devices or to write a story.",
  },
  {
    icon: Briefcase,
    title: "Built around real jobs",
    body: "Vocabulary is sorted by profession, so you learn the words used on your ward, site or workshop first.",
  },
  {
    icon: ShieldCheck,
    title: "Stories checked by people",
    body: "Every community story is read by an editor before it is published.",
  },
] as const;

const OFFER_ICONS = {
  "/test": ClipboardCheck,
  "/vocabulary": BookOpen,
  "/today": CalendarCheck,
  "/exam": GraduationCap,
  "/challenge": Mic,
  "/basics": Hash,
} satisfies Record<(typeof OFFERS)[number]["href"], LucideIcon>;

const ABOUT_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  url: `${SITE_URL}${ABOUT_PATH}`,
  name: `About ${SITE_NAME}`,
  mainEntity: {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    founder: FOUNDERS.map((f) => ({ "@type": "Person", name: f.name })),
  },
};

// The figures are a bonus: if the database is unreachable the page still renders without them.
async function loadTotals() {
  try {
    return await getContentTotals();
  } catch {
    return null;
  }
}

export default async function AboutPage() {
  const totals = await loadTotals();

  return (
    <div className={cn("lp flex min-h-dvh flex-col", landingFontVariables)}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(ABOUT_JSON_LD) }} />
      <PublicHeader />
      <main className="flex-1">
        <PageHeader
          back={{ href: "/", label: <Tx en="Home" /> }}
          eyebrow={<Tx en="About us" />}
          title={<Tx en="German for the people who came to work" />}
          description={
            <Tx en="WortSchicht is free German practice for people building a working life in Germany: nurses, carers, electricians, mechanics and Ausbildung learners." />
          }
        >
          {totals && totals.professionCount > 0 ? (
            <>
              <ReadingChip onInk>
                <Tx en="{n} professions" vars={{ n: totals.professionCount }} />
              </ReadingChip>
              <ReadingChip onInk>
                <Tx en="{n} work words" vars={{ n: totals.wordCount.toLocaleString("en") }} />
              </ReadingChip>
            </>
          ) : null}
          <ReadingChip onInk>
            <Tx en="Free, no sign-up to practise" />
          </ReadingChip>
        </PageHeader>

        <div className="lp-about">
          <section aria-labelledby="story-title" className="lp-about__section">
            <h2 id="story-title" className="lp-about__h2">
              <Tx en="Why we built WortSchicht" />
            </h2>
            <FounderNote />
          </section>

          <section aria-labelledby="principles-title" className="lp-about__section">
            <h2 id="principles-title" className="lp-about__h2">
              <Tx en="How we run it" />
            </h2>
            <ul className="lp-about__grid">
              {PRINCIPLES.map(({ icon: Icon, title, body }) => (
                <li key={title} className="lp-about__principle">
                  <span className="lp-tile__icon" aria-hidden="true"><Icon size={20} /></span>
                  <span>
                    <span className="lp-about__item-title">
                      <TxAny en={title} />
                    </span>
                    <span className="lp-about__item-body">
                      <TxAny en={body} />
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="offers-title" className="lp-about__section">
            <h2 id="offers-title" className="lp-about__h2">
              <Tx en="What you can do here" />
            </h2>
            <ul className="lp-about__grid lp-about__grid--3">
              {OFFERS.map((offer) => {
                const Icon = OFFER_ICONS[offer.href];
                return (
                  <li key={offer.href}>
                    <Link href={offer.href} className="lp-about__offer">
                      <span className="lp-tile__icon" aria-hidden="true"><Icon size={20} /></span>
                      <span className="min-w-0 flex-1">
                        <span className="lp-about__item-title">
                          <TxAny en={offer.label} />
                        </span>
                        <span className="lp-about__item-body">
                          <TxAny en={offer.description} />
                        </span>
                      </span>
                      <ArrowRight size={18} className="lp-about__go" aria-hidden />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>

          <section aria-labelledby="start-title" className="lp-about__section lp-about__close">
            <div className="lp-about__start lp-on-sign">
              <h2 id="start-title" className="lp-about__h2">
                <Tx en="Not sure where to start?" />
              </h2>
              <p>
                <Tx en="Take the level test. You get your CEFR level and a short note on what to practise next." />
              </p>
              <Link href="/test" className="lp-btn lp-btn--primary">
                <Tx en="Take the free test" /> <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
            <ContactCard more={{ href: "/blog/write", label: <Tx en="Or share your own story" /> }} />
          </section>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
