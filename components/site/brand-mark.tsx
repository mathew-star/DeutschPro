import Link from "next/link";
import { t } from "@/lib/design/tokens";

/** Bracketed instrument mark + wordmark. The only logo treatment on the site. */
export function BrandMark({ size = "md" }: { size?: "sm" | "md" }) {
  const box = size === "sm" ? "h-8 w-8 text-[13px]" : "h-9 w-9 text-[15px]";
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="WortSchicht home">
      <span
        className={`relative flex items-center justify-center font-semibold ${box}`}
        style={{ border: `1.5px solid ${t.signal}`, color: t.prose, fontFamily: "var(--font-plex-mono), monospace" }}
        aria-hidden
      >
        <span className="absolute -left-[3px] -top-[3px] h-1.5 w-1.5" style={{ background: t.signal }} />
        D.
      </span>
      <span
        className="text-[15px] font-semibold tracking-tight"
        style={{ color: t.prose, fontFamily: "var(--font-unbounded), sans-serif" }}
      >
        Deutsch<span style={{ color: t.signal }}>Pro</span>
      </span>
    </Link>
  );
}
