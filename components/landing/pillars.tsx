import Link from "next/link";
import { ArrowRight, BookOpen, ListChecks, MessagesSquare, Users, type LucideIcon } from "lucide-react";
import { OpenTutorButton } from "./open-tutor-button";

interface Pillar {
  title: string;
  body: string;
  Icon: LucideIcon;
  tone: "blue" | "signal";
  href: string | null;
}

const PILLARS: readonly Pillar[] = [
  { title: "German tests", body: "General and profession tests, A1 to C2.", Icon: ListChecks, tone: "blue", href: "/test" },
  { title: "Vocabulary", body: "Work words with audio and example sentences.", Icon: BookOpen, tone: "signal", href: "/vocabulary" },
  { title: "Practice German", body: "Chat through real situations at work.", Icon: MessagesSquare, tone: "blue", href: null },
  { title: "Community blog", body: "Stories and tips from people in Germany.", Icon: Users, tone: "signal", href: "/blog" },
];

export default function Pillars() {
  return (
    <section aria-labelledby="pillars-title" className="lp-pillars">
      <div className="lp-container">
        <div className="lp-pillars__panel">
          <div className="lp-pillars__head">
            <span className="lp-dash" aria-hidden="true" />
            <h2 id="pillars-title" className="lp-h3 lp-pillars__title">
              Learn, test and get ready to work in Germany.
            </h2>
          </div>
          <ul className="lp-pillars__list">
            {PILLARS.map(({ title, body, Icon, tone, href }) => (
              <li key={title} className="lp-pillar" data-tone={tone}>
                <span className="lp-pillar__icon" aria-hidden="true"><Icon size={22} /></span>
                <h3 className="lp-pillar__title">
                  {href ? (
                    <Link href={href} className="lp-pillar__hit">{title}</Link>
                  ) : (
                    <OpenTutorButton className="lp-pillar__hit">{title}</OpenTutorButton>
                  )}
                </h3>
                <p className="lp-pillar__body">{body}</p>
                <span className="lp-pillar__go" aria-hidden="true"><ArrowRight size={16} /></span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
