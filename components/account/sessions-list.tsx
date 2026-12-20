"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Monitor } from "lucide-react";
import { authClient } from "@/lib/auth/client";
import { revokeSessionAction } from "@/lib/account/actions";
import type { AccountSessionView } from "@/lib/account/account-service";
import { t } from "@/lib/design/tokens";
import { StatusMessage, SubmitButton, type Status } from "@/components/account/primitives";
import { useSiteLang } from "@/lib/public/site-lang";
import { phrase, type Phrase } from "@/lib/public/phrases";
import { anyPhrase } from "@/lib/public/phrases";
import { dayMonthYear } from "@/lib/public/date-names";
import type { SiteLang } from "@/lib/public/site-langs";

const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short" });
const timeFormat = new Intl.DateTimeFormat("en-GB", { timeStyle: "short" });

function when(iso: string | Date, lang: SiteLang): string {
  const d = new Date(iso);
  return lang === "en" ? dateFormat.format(d) : `${dayMonthYear(d, lang)}, ${timeFormat.format(d)}`;
}

export function SessionsList({ sessions }: { sessions: AccountSessionView[] }) {
  const router = useRouter();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>(null);
  const others = sessions.filter((s) => !s.isCurrent);
  const lang = useSiteLang();
  const tx = (en: Phrase, vars?: Record<string, string | number>) => phrase(en, lang, vars);

  async function revoke(id: string) {
    setBusyId(id);
    const result = await revokeSessionAction(id).catch(() => null);
    setBusyId(null);
    if (!result?.ok) {
      setStatus({ kind: "error", message: anyPhrase(result?.error ?? "Could not sign out that device.", lang) });
      return;
    }
    setStatus({ kind: "success", message: tx("Device signed out.") });
    router.refresh();
  }

  async function revokeOthers() {
    setBusyId("others");
    const { error } = await authClient.revokeOtherSessions();
    setBusyId(null);
    if (error) {
      setStatus({ kind: "error", message: tx("Could not sign out other devices.") });
      return;
    }
    setStatus({ kind: "success", message: tx("All other devices were signed out.") });
    router.refresh();
  }

  return (
    <div className="grid gap-4">
      <ul className="divide-y" style={{ border: `1px solid ${t.line}`, borderColor: t.line }}>
        {sessions.map((s) => (
          <li key={s.id} className="flex flex-wrap items-center gap-3 px-4 py-3" style={{ borderColor: t.line }}>
            <Monitor size={16} aria-hidden style={{ color: t.graphite }} />
            <div className="min-w-0 flex-1">
              <p className="text-[14px] font-semibold" style={{ color: t.ink }}>
                {s.device}
                {s.isCurrent ? (
                  <span className="ml-2 font-mono-tag text-[10px] uppercase" style={{ color: "#15803d" }}>
                    {tx("This device")}
                  </span>
                ) : null}
              </p>
              <p className="text-[12px]" style={{ color: t.graphite }}>
                {tx("Last active {last} · signed in {first}", {
                  last: when(s.lastActiveAt, lang),
                  first: when(s.createdAt, lang),
                })}
              </p>
            </div>
            {s.isCurrent ? null : (
              <SubmitButton
                type="button"
                tone="secondary"
                pending={busyId === s.id}
                disabled={busyId !== null}
                onClick={() => revoke(s.id)}
              >
                {tx("Sign out")}
              </SubmitButton>
            )}
          </li>
        ))}
      </ul>
      {others.length > 0 ? (
        <div>
          <SubmitButton
            type="button"
            tone="secondary"
            pending={busyId === "others"}
            disabled={busyId !== null}
            onClick={revokeOthers}
          >
            {tx("Sign out all other devices")}
          </SubmitButton>
        </div>
      ) : null}
      <StatusMessage status={status} />
    </div>
  );
}
