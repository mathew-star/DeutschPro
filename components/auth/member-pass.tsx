import { useSiteLang } from "@/lib/public/site-lang";
import { phrase } from "@/lib/public/phrases";
import { monthName } from "@/lib/public/date-names";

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
  const lang = useSiteLang();
  const shownName = name.trim() || phrase("Your name", lang);
  const now = new Date();
  const shownHandle = username.trim() || "username";

  return (
    <div className="auth-pass" aria-label={phrase("Preview of your public profile", lang)} role="img">
      <div className="auth-pass__heading"><span>{phrase("YOUR SPACE", lang)}</span><span>WORTSCHICHT / COMMUNITY</span></div>
      <div className="auth-pass__identity">
        <div className="auth-pass__avatar" aria-hidden>{initials(name)}</div>
        <div className="auth-pass__person">
          <strong>{shownName}</strong>
          <span>@{shownHandle}</span>
        </div>
      </div>
      <div className="auth-pass__footer">
        <span className="auth-pass__handle">/u/{shownHandle}</span>
        <span className="shrink-0" suppressHydrationWarning>{monthName(now.getMonth(), lang).slice(0, lang === "en" ? 3 : undefined)} {now.getFullYear()}</span>
      </div>
    </div>
  );
}
