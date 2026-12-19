"use client";

import { useEffect, useState } from "react";
import { Check, ThumbsDown, ThumbsUp } from "lucide-react";
import { t } from "@/lib/design/tokens";
import { useSiteLang } from "@/lib/public/site-lang";
import { testText, type TestKey } from "@/lib/public/test-text";

type Rating = "accurate" | "too_high" | "too_low";

const OPTIONS: { value: Rating; label: TestKey; Icon: typeof ThumbsUp }[] = [
  { value: "accurate", label: "fb.accurate", Icon: ThumbsUp },
  { value: "too_high", label: "fb.tooHigh", Icon: ThumbsDown },
  { value: "too_low", label: "fb.tooLow", Icon: ThumbsDown },
];

const storageKey = (token: string) => `deutschpro:level-feedback:${token}`;

async function send(token: string, rating: Rating, comment?: string): Promise<boolean> {
  try {
    const res = await fetch("/api/test/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, rating, comment }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

/** "Was this level accurate?" — anonymous feedback stored against the session. */
export function ResultFeedback({ token }: { token: string }) {
  const lang = useSiteLang();
  const tx = (key: TestKey, vars?: Record<string, string | number>) => testText(key, lang, vars);
  const [rating, setRating] = useState<Rating | null>(null);
  const [comment, setComment] = useState("");
  const [stage, setStage] = useState<"ask" | "comment" | "done">("ask");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(storageKey(token))) {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable after mount
        setStage("done");
      }
    } catch {
      // Storage unavailable: just ask again.
    }
  }, [token]);

  const remember = () => {
    try {
      window.localStorage.setItem(storageKey(token), "1");
    } catch {
      // Best-effort.
    }
  };

  const choose = async (value: Rating) => {
    setBusy(true);
    setError(false);
    const ok = await send(token, value);
    setBusy(false);
    if (!ok) {
      setError(true);
      return;
    }
    setRating(value);
    remember();
    setStage("comment");
  };

  const submitComment = async () => {
    if (!rating || !comment.trim()) {
      setStage("done");
      return;
    }
    setBusy(true);
    setError(false);
    const ok = await send(token, rating, comment.trim());
    setBusy(false);
    if (ok) setStage("done");
    else setError(true);
  };

  return (
    <section
      className="px-6 py-5"
      style={{ background: t.paperRaised, border: `1px solid ${t.line}` }}
      aria-labelledby="level-feedback-title"
      lang={lang === "en" ? undefined : lang}
    >
      {stage === "done" ? (
        <p className="flex items-center gap-2 text-[14px] font-semibold" style={{ color: t.ink }} role="status">
          <Check size={16} style={{ color: t.moss }} aria-hidden />
          {tx("fb.thanks")}
        </p>
      ) : stage === "comment" ? (
        <div className="flex flex-col gap-3">
          <p id="level-feedback-title" className="text-[14px] font-semibold" style={{ color: t.ink }}>
            {tx("fb.more")} <span style={{ color: t.graphite, fontWeight: 400 }}>{tx("res.optional")}</span>
          </p>
          <label htmlFor="level-feedback-comment" className="sr-only">
            {tx("fb.commentLabel")}
          </label>
          <textarea
            id="level-feedback-comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            maxLength={500}
            rows={3}
            placeholder={tx("fb.placeholder")}
            className="w-full px-3 py-2 text-[14px]"
            style={{ background: t.paper, color: t.ink, border: `1px solid ${t.line}` }}
          />
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={submitComment}
              disabled={busy}
              className="px-4 py-2 text-[13px] font-semibold disabled:opacity-60"
              style={{ background: t.ink, color: t.prose }}
            >
              {comment.trim() ? tx("fb.send") : tx("fb.done")}
            </button>
            <span className="font-mono-tag text-[10.5px]" style={{ color: t.graphite }}>
              {tx("fb.counter", { n: comment.length })}
            </span>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p id="level-feedback-title" className="text-[14px] font-semibold" style={{ color: t.ink }}>
            {tx("fb.question")}
          </p>
          <div className="flex flex-wrap gap-2" role="group" aria-label={tx("fb.rate")}>
            {OPTIONS.map(({ value, label, Icon }) => (
              <button
                key={value}
                type="button"
                onClick={() => choose(value)}
                disabled={busy}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-[13px] font-semibold disabled:opacity-60"
                style={{ background: t.paper, color: t.ink, border: `1px solid ${t.line}` }}
              >
                <Icon size={14} aria-hidden />
                {tx(label)}
              </button>
            ))}
          </div>
        </div>
      )}
      {error ? (
              <p className="mt-2 text-[12.5px]" style={{ color: t.error }} role="alert">
          {tx("fb.error")}
        </p>
      ) : null}
    </section>
  );
}
