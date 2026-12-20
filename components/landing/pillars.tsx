import Link from "next/link";
import { ArrowRight, BookOpen, ListChecks, MessagesSquare, Users, type LucideIcon } from "lucide-react";
import { OpenTutorButton } from "./open-tutor-button";
import { T } from "./t";

interface Pillar {
  id: "tests" | "vocab" | "practice" | "blog";
  Icon: LucideIcon;
  tone: "blue" | "signal";
  href: string | null;
}

const PILLARS: readonly Pillar[] = [
  { id: "tests", Icon: ListChecks, tone: "blue", href: "/test" },
  { id: "vocab", Icon: BookOpen, tone: "signal", href: "/vocabulary" },
  { id: "practice", Icon: MessagesSquare, tone: "blue", href: null },
  { id: "blog", Icon: Users, tone: "signal", href: "/blog" },
];

export default function Pillars() {
  return (
    <section aria-labelledby="pillars-title" className="lp-pillars">
      <div className="lp-container">
        <div className="lp-pillars__panel">
          <div className="lp-pillars__head">
            <span className="lp-dash" aria-hidden="true" />
            <h2 id="pillars-title" className="lp-h3 lp-pillars__title">
              <T k="pillars.title" />
            </h2>
          </div>
          <ul className="lp-pillars__list">
            {PILLARS.map(({ id, Icon, tone, href }) => (
              <li key={id} className="lp-pillar" data-tone={tone}>
                <span className="lp-pillar__icon" aria-hidden="true"><Icon size={22} /></span>
                <h3 className="lp-pillar__title">
                  {href ? (
                    <Link href={href} className="lp-pillar__hit"><T k={`pillars.${id}.title`} /></Link>
                  ) : (
                    <OpenTutorButton className="lp-pillar__hit"><T k={`pillars.${id}.title`} /></OpenTutorButton>
                  )}
                </h3>
                <p className="lp-pillar__body"><T k={`pillars.${id}.body`} /></p>
                <span className="lp-pillar__go" aria-hidden="true"><ArrowRight size={16} /></span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
