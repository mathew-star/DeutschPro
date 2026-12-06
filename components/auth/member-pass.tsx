import { t } from "@/lib/design/tokens";

const mono = { fontFamily: "var(--font-plex-mono), monospace" };
const monthYear = new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric" });

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "–";
  const letters = parts.length > 1 ? `${parts[0]?.[0] ?? ""}${parts.at(-1)?.[0] ?? ""}` : parts[0]?.slice(0, 2) ?? "";
  return letters.toUpperCase();
}

/**
 * Live preview of the public identity a new member gets: exactly what shows
 * next to their stories and comments, and nothing more.
 */
export function MemberPass({ name, username }: { name: string; username: string }) {
  const shownName = name.trim() || "Your name";
  const shownHandle = username.trim() || "username";
  const empty = !name.trim();

  return (
    <div
      className="corner-brackets relative p-5"
      style={{ background: t.paper, color: t.ink }}
      aria-label="Preview of your public profile"
      role="img"
    >
      <div className="flex items-center justify-between">
        <span className="text-[10px] uppercase tracking-[0.12em]" style={{ ...mono, color: t.graphite }}>
          Mitgliedsausweis
        </span>
        <span className="text-[10px] uppercase tracking-[0.12em]" style={{ ...mono, color: t.signal }}>
          DP · Member
        </span>
      </div>

      <div className="mt-5 flex items-center gap-4">
        <div
          className="flex h-14 w-14 shrink-0 items-center justify-center text-[18px] font-bold transition-colors"
          style={{
            background: empty ? "transparent" : t.signal,
            color: empty ? t.graphite : t.prose,
            border: empty ? `1.5px dashed ${t.graphite}` : `1.5px solid ${t.signal}`,
            fontFamily: "var(--font-unbounded), sans-serif",
          }}
          aria-hidden
        >
          {initials(name)}
        </div>
        <div className="min-w-0">
          <p
            className="truncate text-[17px] font-bold leading-tight"
            style={{ fontFamily: "var(--font-unbounded), sans-serif", color: empty ? t.graphite : t.ink }}
          >
            {shownName}
          </p>
          <p className="mt-1 truncate text-[13px]" style={{ ...mono, color: t.graphite }}>
            @{shownHandle}
          </p>
        </div>
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-px text-[11px]" style={{ background: t.line }}>
        <div className="px-3 py-2" style={{ background: t.paper }}>
          <dt className="uppercase tracking-[0.1em]" style={{ ...mono, color: t.graphite }}>
            Profile
          </dt>
          <dd className="mt-0.5 truncate" style={{ ...mono, color: t.ink }}>
            /u/{shownHandle}
          </dd>
        </div>
        <div className="px-3 py-2" style={{ background: t.paper }}>
          <dt className="uppercase tracking-[0.1em]" style={{ ...mono, color: t.graphite }}>
            Since
          </dt>
          <dd className="mt-0.5" style={{ ...mono, color: t.ink }} suppressHydrationWarning>
            {monthYear.format(new Date())}
          </dd>
        </div>
      </dl>
    </div>
  );
}
