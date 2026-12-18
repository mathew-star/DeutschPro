"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Dialog } from "radix-ui";
import "./tutor-chat.css";
import { ArrowUp, ArrowUpRight, BookOpenText, Languages, MessageCircle, MessagesSquare, PenLine, RotateCcw, Square, Trash2, X } from "lucide-react";
import { t } from "@/lib/design/tokens";
import { tutorPageContext } from "@/lib/public/tutor-context";
import { OPEN_TUTOR_EVENT } from "./tutor-events";
import type { TutorTurn } from "@/lib/public/tutor";

const MAX_INPUT = 800;
const MAX_SAVED_TURNS = 24;
const STORAGE_PREFIX = "deutschpro:tutor:v2:";

type Session = { turns: TutorTurn[]; historyToken: string | null };
const EMPTY_SESSION: Session = { turns: [], historyToken: null };

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

const STARTERS = [
  { label: "Explain a word", draft: "Explain this German word with its article and an example: ", Icon: BookOpenText },
  { label: "Correct a sentence", draft: "Correct my German sentence and explain one mistake: ", Icon: PenLine },
  { label: "Practice a conversation", draft: "Let's practise a short workplace conversation in German at A2 level. Ask me one question at a time.", Icon: MessagesSquare },
] as const;

function storageKey(scope: string): string {
  return `${STORAGE_PREFIX}${scope}`;
}

function loadSession(scope: string): Session {
  try {
    const raw = window.sessionStorage.getItem(storageKey(scope));
    if (!raw) return EMPTY_SESSION;
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) return EMPTY_SESSION;
    if (!Array.isArray(parsed.turns) || parsed.turns.length > MAX_SAVED_TURNS ||
        typeof parsed.historyToken !== "string" || parsed.historyToken.length > 32_000) return EMPTY_SESSION;
    const turns: TutorTurn[] = [];
    const rawTurns: unknown[] = parsed.turns;
    for (const turn of rawTurns) {
      if (!isRecord(turn)) return EMPTY_SESSION;
      if ((turn.role !== "user" && turn.role !== "assistant") ||
          typeof turn.content !== "string" || !turn.content.trim() || turn.content.length > 1800) return EMPTY_SESSION;
      turns.push({ role: turn.role, content: turn.content });
    }
    if (turns.length === 0 || turns.at(-1)?.role !== "assistant") return EMPTY_SESSION;
    return { turns, historyToken: parsed.historyToken };
  } catch {
    return EMPTY_SESSION;
  }
}

function saveSession(scope: string, session: Session): void {
  try {
    if (!session.historyToken) {
      window.sessionStorage.removeItem(storageKey(scope));
      return;
    }
    window.sessionStorage.setItem(storageKey(scope), JSON.stringify({
      turns: session.turns.slice(-MAX_SAVED_TURNS),
      historyToken: session.historyToken,
    }));
  } catch {
    // Storage can be disabled by the browser; the conversation still works in memory.
  }
}

function TutorPanel({ scope, professionSlug }: { scope: string; professionSlug: string | null }) {
  const [open, setOpen] = useState(false);
  const [session, setSession] = useState<Session>(EMPTY_SESSION);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [viewport, setViewport] = useState<{ height: number; top: number } | null>(null);
  const [remaining, setRemaining] = useState<number | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);
  const requestRef = useRef<AbortController | null>(null);
  const pendingRef = useRef<{ before: Session; message: string } | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sessionStorage is unavailable during server render.
    setSession(loadSession(scope));
    return () => requestRef.current?.abort();
  }, [scope]);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN_TUTOR_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_TUTOR_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (open) listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [session.turns, busy, open]);

  useEffect(() => {
    const area = inputRef.current;
    if (!area) return;
    area.style.height = "auto";
    area.style.height = `${Math.min(area.scrollHeight, 112)}px`;
  }, [input, open]);

  useEffect(() => {
    if (!open || !window.visualViewport) return;
    const visual = window.visualViewport;
    const update = () => setViewport({ height: visual.height, top: visual.offsetTop });
    update();
    visual.addEventListener("resize", update);
    visual.addEventListener("scroll", update);
    return () => {
      visual.removeEventListener("resize", update);
      visual.removeEventListener("scroll", update);
    };
  }, [open]);

  function close() {
    setOpen(false);
    window.requestAnimationFrame(() => openerRef.current?.focus());
  }

  function clear() {
    requestRef.current?.abort();
    requestRef.current = null;
    pendingRef.current = null;
    setBusy(false);
    setSession(EMPTY_SESSION);
    saveSession(scope, EMPTY_SESSION);
    setInput("");
    setError(null);
    setRemaining(null);
    inputRef.current?.focus();
  }

  function stop() {
    requestRef.current?.abort();
    requestRef.current = null;
    const pending = pendingRef.current;
    pendingRef.current = null;
    if (pending) {
      setSession(pending.before);
      setInput(pending.message);
    }
    setBusy(false);
    setError("Response stopped. You can edit and retry.");
    inputRef.current?.focus();
  }

  async function send(text: string) {
    const message = text.trim();
    if (!message || message.length > MAX_INPUT || requestRef.current) return;
    const before = session;
    const nextTurns: TutorTurn[] = [...before.turns, { role: "user" as const, content: message }].slice(-MAX_SAVED_TURNS);
    const controller = new AbortController();
    requestRef.current = controller;
    pendingRef.current = { before, message };
    setSession({ ...before, turns: nextTurns });
    setInput("");
    setBusy(true);
    setError(null);

    try {
      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, historyToken: before.historyToken ?? undefined, professionSlug }),
        cache: "no-store",
        signal: controller.signal,
      });
      const data: unknown = await response.json().catch(() => null);
      if (requestRef.current !== controller) return;
      if (!response.ok || !isRecord(data)) {
        if (response.status === 429) throw new Error("You've reached the practice limit. Please try again later.");
        if (response.status === 400 && before.historyToken) {
          saveSession(scope, EMPTY_SESSION);
          setSession(EMPTY_SESSION);
          throw new Error("This conversation expired. Start a fresh chat to continue.");
        }
        throw new Error("The tutor could not answer. Please try again.");
      }
      if (typeof data.reply !== "string" || !data.reply.trim() ||
          typeof data.historyToken !== "string" || data.historyToken.length > 32_000) {
        throw new Error("The tutor returned an invalid answer. Please try again.");
      }
      const updated: Session = {
        turns: [...nextTurns, { role: "assistant" as const, content: data.reply }].slice(-MAX_SAVED_TURNS),
        historyToken: data.historyToken,
      };
      setSession(updated);
      saveSession(scope, updated);
      setRemaining(typeof data.remaining === "number" ? data.remaining : null);
    } catch (caught) {
      if (requestRef.current !== controller) return;
      if (caught instanceof DOMException && caught.name === "AbortError") return;
      setSession((current) => current.historyToken ? before : EMPTY_SESSION);
      setInput(message);
      setError(caught instanceof Error ? caught.message : "No connection. Please try again.");
    } finally {
      if (requestRef.current === controller) {
        requestRef.current = null;
        pendingRef.current = null;
        setBusy(false);
      }
    }
  }

  return (
    <>
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/20" />
          <Dialog.Content asChild aria-modal="true" aria-describedby="tutor-description" onCloseAutoFocus={(event) => {
            event.preventDefault();
            openerRef.current?.focus();
          }}>
        <section
          className="tutor-dialog fixed inset-x-0 z-50 flex flex-col overflow-hidden overscroll-none shadow-2xl sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[440px] sm:rounded-2xl"
          style={{ background: t.paper, border: `1px solid ${t.line}`, ...(viewport ? { "--tutor-height": `${viewport.height}px`, "--tutor-top": `${viewport.top}px` } : {}) }}
        >
          <header className="flex shrink-0 items-center gap-3 px-4 py-3.5 sm:px-5" style={{ background: t.prose, borderBottom: `1px solid ${t.line}` }}>
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl" style={{ background: t.ink, color: t.prose }}>
              <Languages size={20} strokeWidth={1.8} aria-hidden />
            </div>
            <div className="min-w-0 flex-1">
              <Dialog.Title asChild><h2 className="text-[16px] font-bold leading-tight" style={{ color: t.ink }}>German tutor</h2></Dialog.Title>
              <p id="tutor-description" className="mt-0.5 truncate text-[12px]" style={{ color: t.graphite }}>
                {professionSlug ? `Workplace practice · ${professionSlug.replaceAll("-", " ")}` : "Your German practice partner"}
              </p>
            </div>
            <div className="flex items-center gap-0.5">
              {busy ? (
                <button type="button" onClick={stop} aria-label="Stop tutor response" title="Stop response"
                  className="flex size-11 items-center justify-center rounded-full transition-colors hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2" style={{ color: t.ink }}>
                  <Square size={16} aria-hidden />
                </button>
              ) : null}
              {session.turns.length > 0 ? (
                <button type="button" onClick={clear} disabled={busy} aria-label="Start a new conversation" title="Start a new conversation"
                  className="flex size-11 items-center justify-center rounded-full transition-colors hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40" style={{ color: t.graphite }}>
                  <Trash2 size={17} aria-hidden />
                </button>
              ) : null}
              <button type="button" onClick={close} aria-label="Close tutor"
                className="flex size-11 items-center justify-center rounded-full transition-colors hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2" style={{ color: t.ink }}>
                <X size={19} aria-hidden />
              </button>
            </div>
          </header>

          <div ref={listRef} role="log" aria-label="Tutor conversation" aria-live="polite" className="min-h-0 flex-1 touch-pan-y overflow-y-auto overscroll-y-contain px-4 py-5 sm:px-5 sm:py-6">
            {session.turns.length === 0 ? (
              <div className="flex h-full flex-col justify-center pb-8">
                <span className="mb-5 flex size-12 items-center justify-center rounded-2xl" style={{ background: t.paperRaised, color: t.signalDark }}>
                  <MessageCircle size={23} strokeWidth={1.7} aria-hidden />
                </span>
                <p className="max-w-[320px] text-[23px] font-bold leading-[1.2]" style={{ color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" }}>
                  Let’s make German feel easier.
                </p>
                <p className="mt-3 max-w-[330px] text-[13px] leading-relaxed" style={{ color: t.graphite }}>
                  Ask anything about German for daily life and work. We can start with a word, a sentence, or a conversation.
                </p>
                <div className="mt-7 flex flex-wrap gap-2" aria-label="Practice starters">
                  {STARTERS.map((starter) => (
                    <button key={starter.label} type="button" disabled={busy}
                      onClick={() => { setInput(starter.draft); inputRef.current?.focus(); }}
                      className="inline-flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-[12px] font-medium transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transform-none disabled:opacity-50"
                      style={{ borderColor: t.line, background: t.prose, color: t.ink }}>
                      <starter.Icon size={15} strokeWidth={1.8} style={{ color: t.signalDark }} aria-hidden />
                      {starter.label}
                      <ArrowUpRight size={13} className="opacity-50" aria-hidden />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                {session.turns.map((turn, index) => (
                  <div key={`${index}-${turn.role}`} className={turn.role === "user" ? "flex justify-end" : "flex items-end gap-2.5"}>
                    {turn.role === "assistant" ? (
                      <span className="mb-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold" style={{ background: t.ink, color: t.prose }} aria-hidden>
                        D
                      </span>
                    ) : null}
                    <p className={`max-w-[85%] whitespace-pre-wrap break-words px-4 py-3 text-[13.5px] leading-[1.55] ${turn.role === "user" ? "rounded-2xl rounded-br-sm" : "rounded-2xl rounded-bl-sm"}`}
                      style={turn.role === "user"
                        ? { background: t.ink, color: t.prose }
                        : { background: t.prose, color: t.ink, border: `1px solid ${t.line}` }}>
                      <span className="sr-only">{turn.role === "user" ? "You: " : "Tutor: "}</span>
                      {turn.content}
                    </p>
                  </div>
                ))}
              </div>
            )}
            {busy ? (
              <div className="mt-5 flex items-end gap-2.5" role="status" aria-label="Tutor is thinking">
                <span className="flex size-7 items-center justify-center rounded-lg text-[11px] font-bold" style={{ background: t.ink, color: t.prose }} aria-hidden>D</span>
                <span className="flex items-center gap-1 rounded-2xl rounded-bl-sm px-4 py-3" style={{ background: t.prose, border: `1px solid ${t.line}` }} aria-hidden>
                  <span className="size-1.5 animate-pulse rounded-full motion-reduce:animate-none" style={{ background: t.graphite }} />
                  <span className="size-1.5 animate-pulse rounded-full motion-reduce:animate-none [animation-delay:150ms]" style={{ background: t.graphite }} />
                  <span className="size-1.5 animate-pulse rounded-full motion-reduce:animate-none [animation-delay:300ms]" style={{ background: t.graphite }} />
                </span>
              </div>
            ) : null}
          </div>

          <div className="shrink-0 px-4 pb-[max(14px,env(safe-area-inset-bottom))] pt-3 sm:px-5 sm:pb-4" style={{ background: t.prose, borderTop: `1px solid ${t.line}` }}>
            {error ? (
              <div role="alert" className="mb-3 flex items-start justify-between gap-2 rounded-xl px-3 py-2.5 text-xs" style={{ background: t.paperRaised, color: t.signalDark }}>
                <span>{error}</span>
                {input.trim() ? <button type="button" onClick={() => void send(input)} className="inline-flex shrink-0 items-center gap-1 font-semibold underline">
                  <RotateCcw size={12} aria-hidden /> Retry
                </button> : null}
              </div>
            ) : null}
            <form onSubmit={(event) => { event.preventDefault(); void send(input); }} className="flex items-end gap-2 rounded-2xl border px-2 py-2 pl-3 focus-within:ring-2 focus-within:ring-current" style={{ background: t.paper, borderColor: t.line, color: t.signalDark }}>
              <label htmlFor="tutor-input" className="sr-only">Message the German tutor</label>
              <textarea id="tutor-input" ref={inputRef} value={input} rows={1} maxLength={MAX_INPUT}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
                    event.preventDefault();
                    void send(input);
                  }
                }}
                placeholder="Ask anything about German…" aria-describedby="tutor-hint" enterKeyHint="send"
                className="max-h-28 min-h-9 flex-1 resize-none overflow-y-auto border-0 bg-transparent px-1 py-2 text-[16px] leading-6 outline-none placeholder:opacity-60"
                style={{ color: t.ink }} />
              <button type="submit" disabled={busy || !input.trim()} aria-label="Send message"
                className="flex size-11 shrink-0 items-center justify-center rounded-xl transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
                style={{ background: t.signal, color: t.prose }}>
                <ArrowUp size={18} aria-hidden />
              </button>
            </form>
            <div id="tutor-hint" className="mt-2 flex items-start justify-between gap-2 text-[10px] leading-snug" style={{ color: t.graphite }}>
              <span>AI can make mistakes. Saved in this tab.</span>
              {input.length > 600 ? <span className="shrink-0">{input.length}/{MAX_INPUT}</span> : null}
            </div>
            {remaining !== null ? <p className="mt-1 text-[10px]" style={{ color: t.graphite }}>{remaining} messages available this hour</p> : null}
          </div>
        </section>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      {!open ? (
        <button ref={openerRef} type="button" onClick={() => setOpen(true)} aria-label="Open German tutor chat"
          className="app-fab fixed right-4 z-50 inline-flex min-h-12 min-w-12 items-center justify-center gap-2.5 rounded-full p-3.5 text-sm font-semibold shadow-xl transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transform-none sm:right-6 sm:px-4 sm:py-3"
          style={{ background: t.signal, color: t.prose }}>
          <MessageCircle size={19} aria-hidden />
          <span className="hidden sm:inline">Practice German</span>
        </button>
      ) : null}
    </>
  );
}

/** Hide help during a live test; each profession has its own practice transcript. */
export function TutorChat() {
  const context = tutorPageContext(usePathname());
  if (!context.visible) return null;
  const scope = context.professionSlug ?? "general";
  return <TutorPanel key={scope} scope={scope} professionSlug={context.professionSlug} />;
}
