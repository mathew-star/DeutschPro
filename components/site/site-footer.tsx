import Link from "next/link";
import { t } from "@/lib/design/tokens";
import { BrandMark } from "@/components/site/brand-mark";

export const FOOTER_COLUMNS = [
  {
    heading: "Tests",
    links: [
      { label: "General German test", href: "/test/general" },
      { label: "Profession tests", href: "/test" },
      { label: "Nurse test", href: "/test/nurse" },
      { label: "Electrician test", href: "/test/electrician" },
    ],
  },
  {
    heading: "Vocabulary",
    links: [
      { label: "Everyday German", href: "/vocabulary/general" },
      { label: "German for nurses", href: "/vocabulary/nurse" },
      { label: "German for electricians", href: "/vocabulary/electrician" },
      { label: "German for mechanics", href: "/vocabulary/automotive-technician" },
      { label: "All professions", href: "/vocabulary" },
    ],
  },
  {
    heading: "Practice",
    links: [
      { label: "Roadmap A1–C1", href: "/roadmap" },
      { label: "Alphabet & numbers", href: "/basics" },
      { label: "Reading", href: "/reading" },
      { label: "Listening", href: "/listening" },
      { label: "Grammar", href: "/grammar" },
      { label: "Daily practice", href: "/today" },
      { label: "B1 mock exam", href: "/exam" },
      { label: "Say-it challenge", href: "/challenge" },
    ],
  },
  {
    heading: "Community",
    links: [
      { label: "Stories", href: "/blog" },
      { label: "Write a story", href: "/blog/write" },
      { label: "Your account", href: "/account" },
      { label: "How it works", href: "/#how-it-works" },
      { label: "About us", href: "/about" },
    ],
  },
] as const;

const mono = { fontFamily: "var(--font-plex-mono), monospace" };

/** The single site footer for every public page. Static, no client JS. */
export function SiteFooter() {
  return (
    <footer className="w-full" style={{ background: t.ink, borderTop: `1px solid ${t.lineOnInk}` }}>
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-5">
          <div className="col-span-2 sm:col-span-1">
            <BrandMark size="sm" />
            <p className="mt-5 max-w-[220px] text-[13px] leading-relaxed" style={{ color: t.fog }}>
              German for the people who came to work. Tests, trade vocabulary and stories from
              people who did it.
            </p>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <p className="mb-4 text-[11px] uppercase tracking-[0.12em]" style={{ ...mono, color: t.prose }}>
                {col.heading}
              </p>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[13px] transition-colors hover:text-[#F4F1E9]"
                      style={{ color: t.fog }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div
          className="mt-12 flex flex-col gap-3 pt-6 sm:flex-row sm:items-center sm:justify-between"
          style={{ borderTop: `1px solid ${t.lineOnInk}` }}
        >
          <p className="text-[12px]" style={{ color: t.fog }}>
            © {new Date().getFullYear()} WortSchicht
          </p>
          <p className="text-[11px] uppercase tracking-[0.08em]" style={{ ...mono, color: t.fog }}>
            Free tests · No sign-up for tests or vocabulary
          </p>
        </div>
      </div>
    </footer>
  );
}
