"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle, Send, Trash2, X } from "lucide-react";
import { t } from "@/lib/design/tokens";
import { tutorPageContext } from "@/lib/public/tutor-context";

interface Turn {
  role: "user" | "assistant";
  content: string;
}

const STORAGE_KEY = "deutschpro:tutor";
const MAX_INPUT = 800;

const STARTERS = [
  { label: "Explain a word", text: "Explain this German word and give an example sentence: " },
  { label: "Correct my sentence", text: "Please correct my German sentence: " },
  { label: "Role-play at work", text: "Let's role-play a short conversation at my workplace in German." },
];

function loadTurns(): Turn[] {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed)
      ? parsed.filter(
          (m): m is Turn =>
            !!m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string"
        )
      : [];
  } catch {
    return [];
  }
}

function saveTurns(turns: Turn[]) {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(turns.slice(-40)));
  } catch {
    // Best-effort.
  }
}

/** Floating AI German tutor. Hidden during a running test and outside the public site. */
export function TutorChat() {
  const pathname = usePathname();
  const context = tutorPageContext(pathname);

  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sessionStorage is only readable after mount
    setTurns(loadTurns());
  }, []);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [turns, busy, open]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!context.visible) return null;

  const send = async (text: string) => {
    const content = text.trim();
    if (!content || busy) return;
    const next: Turn[] = [...turns, { role: "user", content }];
    setTurns(next);
    saveTurns(next);
    setInput("");
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next, professionSlug: context.professionSlug }),
      });
      const data: { reply?: string; error?: string } = await res.json().catch(() => ({}));
      if (!res.ok || !data.reply) {
        setError(
          res.status === 429
            ? "You've sent a lot of messages. Please take a short break and try again later."
            : data.error ?? "The tutor could not answer just now. Please try again."
        );
        return;
      }
      const withReply: Turn[] = [...next, { role: "assistant", content: data.reply }];
      setTurns(withReply);
      saveTurns(withReply);
    } catch {
      setError("No connection. Please check your internet and try again.");
    } finally {
      setBusy(false);
    }
  };

  const clear = () => {
    setTurns([]);
    saveTurns([]);
    setError(null);
  };

  return (
    <>
      {open ? (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="tutor-title"
          className="fixed z-50 bottom-0 right-0 sm:bottom-5 sm:right-5 flex w-full sm:w-[380px] h-[min(600px,100dvh)] sm:h-[min(560px,calc(100dvh-40px))] flex-col shadow-2xl"
          style={{ background: t.paper, border: `1px solid ${t.line}` }}
        >
          <div className="flex items-center justify-between px-4 py-3" style={{ background: t.ink }}>
            <div>
              <p id="tutor-title" className="text-[14px] font-semibold" style={{ color: t.prose }}>
                German tutor
              </p>
              <p className="font-mono-tag text-[10px] uppercase" style={{ color: t.fog }}>
                {context.professionSlug ? "AI · help for this job" : "AI · ask me anything in German"}
              </p>
            </div>
            <div className="flex items-center gap-1">
              {turns.length > 0 ? (
                <button
                  type="button"
                  onClick={clear}
                  aria-label="Clear conversation"
                  title="Clear conversation"
                  className="p-2"
                  style={{ color: t.fog }}
                >
                  <Trash2 size={16} aria-hidden />
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close tutor"
                className="p-2"
                style={{ color: t.prose }}
              >
                <X size={18} aria-hidden />
              </button>
            </div>
          </div>

          <div ref={listRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3" aria-live="polite">
            {turns.length === 0 ? (
              <div className="space-y-3">
                <p className="text-[14px] leading-relaxed" style={{ color: t.ink }}>
                  Hallo! 👋 I can explain words, correct your sentences, and practise work conversations with you{context.professionSlug ? " for this job" : ""}.
                </p>
                <div className="flex flex-wrap gap-2">
                  {STARTERS.map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => {
                        if (s.text.endsWith(": ")) {
                          setInput(s.text);
                          inputRef.current?.focus();
                        } else {
                          void send(s.text);
                        }
                      }}
                      className="px-3 py-1.5 text-[12.5px] font-semibold"
                      style={{ background: t.paperRaised, color: t.ink, border: `1px solid ${t.line}` }}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {turns.map((m, i) => (
              <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                <p
                  className="max-w-[85%] whitespace-pre-wrap break-words px-3 py-2 text-[14px] leading-relaxed"
                  style={
                    m.role === "user"
                      ? { background: t.ink, color: t.prose }
                      : { background: t.paperRaised, color: t.ink, border: `1px solid ${t.line}` }
                  }
                >
                  <span className="sr-only">{m.role === "user" ? "You: " : "Tutor: "}</span>
                  {m.content}
                </p>
              </div>
            ))}

            {busy ? (
              <p className="text-[13px] italic" style={{ color: t.graphite }} role="status">
                Tutor is typing…
              </p>
            ) : null}
            {error ? (
              <p className="text-[13px]" style={{ color: t.signalDark }} role="alert">
                {error}
              </p>
            ) : null}
          </div>

          <form
            className="flex items-end gap-2 px-3 py-3"
            style={{ borderTop: `1px solid ${t.line}` }}
            onSubmit={(e) => {
              e.preventDefault();
              void send(input);
            }}
          >
            <label htmlFor="tutor-input" className="sr-only">
              Message the German tutor
            </label>
            <textarea
              id="tutor-input"
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  void send(input);
                }
              }}
              rows={2}
              maxLength={MAX_INPUT}
              placeholder="Type in English or German…"
              className="flex-1 resize-none px-3 py-2 text-[14px]"
              style={{ background: "#fff", color: t.ink, border: `1px solid ${t.line}` }}
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              aria-label="Send message"
              className="p-3 disabled:opacity-50"
              style={{ background: t.signal, color: t.prose }}
            >
              <Send size={16} aria-hidden />
            </button>
          </form>
          <p className="px-4 pb-2 font-mono-tag text-[9.5px]" style={{ color: t.graphite }}>
            AI tutor: it can make mistakes. Double-check important information.
          </p>
        </div>
      ) : null}

      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open German tutor chat"
          title="Ask the tutor"
          className="fixed z-50 bottom-4 right-4 sm:bottom-5 sm:right-5 inline-flex items-center gap-2 rounded-full p-3.5 sm:rounded-none sm:px-4 sm:py-3 text-[13px] font-semibold shadow-lg transition-transform hover:-translate-y-0.5"
          style={{ background: t.signal, color: t.prose }}
        >
          <MessageCircle size={20} aria-hidden />
          {/* Icon only on phones so it doesn't cover the content underneath. */}
          <span className="hidden sm:inline">Ask the tutor</span>
        </button>
      ) : null}
    </>
  );
}
