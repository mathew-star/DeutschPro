import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { t } from "@/lib/design/tokens";

export function PublicHeader() {
  return (
    <header
      className="sticky top-0 z-40 w-full"
      style={{
        background: "rgba(21,23,27,0.92)",
        backdropFilter: "blur(14px)",
        borderBottom: `1px solid ${t.lineOnInk}`,
      }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-[64px] flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div
            className="w-9 h-9 flex items-center justify-center relative"
            style={{ border: `1.5px solid ${t.signal}` }}
          >
            <span
              className="absolute -top-[3px] -left-[3px] w-1.5 h-1.5"
              style={{ background: t.signal }}
            />
            <span
              className="text-[15px] font-semibold"
              style={{ color: t.prose, fontFamily: "var(--font-plex-mono), monospace" }}
            >
              D.
            </span>
          </div>
          <span
            className="font-semibold text-[15px] tracking-tight"
            style={{ color: t.prose, fontFamily: "var(--font-unbounded), sans-serif" }}
          >
            Deutsch<span style={{ color: t.signal }}>Pro</span>
          </span>
        </Link>

        <nav className="flex items-center gap-6">
          <Link
            href="/blog"
            className="hidden sm:inline text-[13px] font-medium uppercase tracking-[0.08em]"
            style={{ color: t.fog, fontFamily: "var(--font-plex-mono), monospace" }}
          >
            Blog
          </Link>
          <Link
            href="/test"
            className="hidden sm:inline text-[13px] font-medium uppercase tracking-[0.08em]"
            style={{ color: t.fog, fontFamily: "var(--font-plex-mono), monospace" }}
          >
            Tests
          </Link>
          <Link
            href="/vocabulary"
            className="hidden sm:inline text-[13px] font-medium uppercase tracking-[0.08em]"
            style={{ color: t.fog, fontFamily: "var(--font-plex-mono), monospace" }}
          >
            Vocabulary
          </Link>
          <Link
            href="/test"
            className="px-4 py-2 text-[13px] font-semibold flex items-center gap-1.5"
            style={{ background: t.signal, color: t.prose }}
          >
            Start free test
            <ArrowRight size={14} />
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function PublicFooter() {
  return (
    <footer
      className="w-full"
      style={{ background: t.ink, borderTop: `1px solid ${t.lineOnInk}` }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span
            className="font-semibold text-[15px]"
            style={{ color: t.prose, fontFamily: "var(--font-unbounded), sans-serif" }}
          >
            Deutsch<span style={{ color: t.signal }}>Pro</span>
          </span>
          <p className="text-[12px] mt-1" style={{ color: t.fog }}>
            German for the people who came to work.
          </p>
        </div>
        <div className="flex items-center gap-6 text-[13px]">
          <Link href="/vocabulary" style={{ color: t.fog }}>
            Vocabulary
          </Link>
          <Link href="/test" style={{ color: t.fog }}>
            Tests
          </Link>
          <Link href="/" style={{ color: t.fog }}>
            Home
          </Link>
        </div>
      </div>
    </footer>
  );
}
