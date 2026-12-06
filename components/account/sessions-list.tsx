"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Monitor } from "lucide-react";
import { authClient } from "@/lib/auth/client";
import { revokeSessionAction } from "@/lib/account/actions";
import type { AccountSessionView } from "@/lib/account/account-service";
import { t } from "@/lib/design/tokens";
import { StatusMessage, SubmitButton, type Status } from "@/components/account/primitives";

const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short" });

export function SessionsList({ sessions }: { sessions: AccountSessionView[] }) {
  const router = useRouter();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>(null);
  const others = sessions.filter((s) => !s.isCurrent);

  async function revoke(id: string) {
    setBusyId(id);
    const result = await revokeSessionAction(id).catch(() => null);
    setBusyId(null);
    if (!result?.ok) {
      setStatus({ kind: "error", message: result?.error ?? "Could not sign out that device." });
      return;
    }
    setStatus({ kind: "success", message: "Device signed out." });
    router.refresh();
  }

  async function revokeOthers() {
    setBusyId("others");
    const { error } = await authClient.revokeOtherSessions();
    setBusyId(null);
    if (error) {
      setStatus({ kind: "error", message: "Could not sign out other devices." });
      return;
    }
    setStatus({ kind: "success", message: "All other devices were signed out." });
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
                    This device
                  </span>
                ) : null}
              </p>
              <p className="text-[12px]" style={{ color: t.graphite }}>
                Last active {dateFormat.format(new Date(s.lastActiveAt))} · signed in{" "}
                {dateFormat.format(new Date(s.createdAt))}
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
                Sign out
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
            Sign out all other devices
          </SubmitButton>
        </div>
      ) : null}
      <StatusMessage status={status} />
    </div>
  );
}
