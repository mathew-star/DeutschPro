import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, CaseSensitive, ClipboardCheck, Headphones, Mic, Route, type LucideIcon } from "lucide-react";
import { PRACTICE_PATH, PRACTICE_PROFESSIONS, READING_PROFESSIONS, type PracticeMode } from "@/lib/public/reading";
import { EXAM_PATH } from "@/lib/public/exam";
import { BASICS_PATH } from "@/lib/public/basics";
import { CHALLENGE_PATH } from "@/lib/public/challenge";
import { ROADMAP_PATH } from "@/lib/public/roadmap";
import { T } from "./t";

const storyCount = (mode: PracticeMode) => PRACTICE_PROFESSIONS[mode].reduce((n, p) => n + p.stories.length, 0);
const TRADES = READING_PROFESSIONS.map((p) => p.nameEn.toLowerCase()).join(", ");

interface Card {
  title: ReactNode;
  body: ReactNode;
  meta: ReactNode;
  cta: ReactNode;
  href: string;
  Icon: LucideIcon;
}

const CARDS: readonly Card[] = [
  {
    title: <T k="practice.reading.title" />,
    body: <T k="practice.reading.body" />,
    meta: <T k="practice.stories" n={storyCount("reading")} />,
    cta: <T k="practice.reading.cta" />,
    href: PRACTICE_PATH.reading,
    Icon: BookOpen,
  },
  {
    title: <T k="practice.listening.title" />,
    body: <T k="practice.listening.body" />,
    meta: <T k="practice.stories" n={storyCount("listening")} />,
    cta: <T k="practice.listening.cta" />,
    href: PRACTICE_PATH.listening,
    Icon: Headphones,
  },
  {
    title: <T k="practice.exam.title" />,
    body: <T k="practice.exam.body" />,
    meta: <T k="practice.exam.meta" />,
    cta: <T k="practice.exam.cta" />,
    href: EXAM_PATH,
    Icon: ClipboardCheck,
  },
];

/** Smaller links under the cards, for the newest practice pages. */
const NEW_LINKS: readonly { label: ReactNode; note: ReactNode; href: string; Icon: LucideIcon }[] = [
  {
    label: <T k="practice.roadmap.label" />,
    note: <T k="practice.roadmap.note" />,
    href: ROADMAP_PATH,
    Icon: Route,
  },
  {
    label: <T k="practice.basics.label" />,
    note: <T k="practice.basics.note" />,
    href: BASICS_PATH,
    Icon: CaseSensitive,
  },
  {
    label: <T k="practice.challenge.label" />,
    note: <T k="practice.challenge.note" />,
    href: CHALLENGE_PATH,
    Icon: Mic,
  },
];

/** Landing section pointing to reading, listening and the mock exam. */
export default function PracticePreview() {
  return (
    <section id="practice" aria-labelledby="practice-title" className="lp-section">
      <div className="lp-container">
        <div className="lp-head">
          <h2 id="practice-title" className="lp-h2">
            <T k="practice.title" />
          </h2>
          <p className="lp-body">
            <T k="practice.lead" n={TRADES} />
          </p>
        </div>
        <ul className="m-0 grid list-none gap-4 p-0 md:grid-cols-3">
          {CARDS.map(({ title, body, meta, cta, href, Icon }) => (
            <li
              key={href}
              className="flex flex-col gap-4 p-6"
              style={{
                background: "var(--lp-surface)",
                border: "1px solid var(--lp-line)",
                borderRadius: "var(--lp-radius-lg)",
                boxShadow: "var(--lp-shadow-sm)",
              }}
            >
              <span
                className="grid h-11 w-11 place-items-center"
                style={{ background: "var(--lp-sign-tint)", color: "var(--lp-sign)", borderRadius: "var(--lp-radius)" }}
                aria-hidden
              >
                <Icon size={20} />
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="lp-h3">{title}</h3>
                <p className="lp-small">{meta}</p>
              </div>
              <p className="lp-body flex-1">{body}</p>
              <Link href={href} className="lp-btn lp-btn--secondary lp-btn--sm self-start">
                {cta}
                <ArrowRight size={15} aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
        <ul className="m-0 mt-4 grid list-none gap-3 p-0 md:grid-cols-2">
          {NEW_LINKS.map(({ label, note, href, Icon }) => (
            <li key={href}>
              <Link
                href={href}
                className="group flex items-center gap-4 p-4"
                style={{
                  background: "var(--lp-surface)",
                  border: "1px solid var(--lp-line)",
                  borderRadius: "var(--lp-radius-lg)",
                }}
              >
                <span
                  className="grid h-10 w-10 shrink-0 place-items-center"
                  style={{ background: "var(--lp-sign-tint)", color: "var(--lp-sign)", borderRadius: "var(--lp-radius)" }}
                  aria-hidden
                >
                  <Icon size={18} />
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="lp-h3 flex items-center gap-2 text-[17px]">
                    {label}
                    <span className="rounded-full bg-[#FFF1EC] px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#D9482A]">
                      <T k="new" />
                    </span>
                  </span>
                  <span className="lp-small">{note}</span>
                </span>
                <ArrowRight size={16} className="shrink-0 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
