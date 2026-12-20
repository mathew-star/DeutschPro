"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Bell, BellOff, BellRing, Loader2, Share, SquarePlus, X } from "lucide-react";
import { toast } from "sonner";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { card, primaryButton, secondaryButton } from "@/components/daily/ui";
import {
  changeReminderTime,
  detectReminderSupport,
  disableReminder,
  enableReminder,
  isReminderSnoozed,
  loadStoredDevice,
  ReminderError,
  snoozeReminderOffer,
  syncReminder,
  type StoredDevice,
} from "@/lib/push/client";
import {
  clampReminderMinute,
  formatReminderMinute,
  parseReminderTime,
  REMINDER_PRESETS,
  suggestReminderMinute,
} from "@/lib/push/reminder-time";
import { REMINDER_MINUTE_MAX, REMINDER_MINUTE_MIN, type DeviceStatus } from "@/lib/push/schemas";
import { useSiteLang } from "@/lib/public/site-lang";
import { phrase, type Phrase } from "@/lib/public/phrases";
import { anyPhrase } from "@/lib/public/phrases";
import { withNodes } from "@/components/site/tx";
import { cn } from "@/lib/utils";

/**
 * The daily reminder on /today. The offer appears only after the learner
 * finished today's practice (a moment of value), never on page load, and our
 * own card comes before the browser's prompt, because a browser "Block" is
 * close to permanent.
 */

type View =
  | { kind: "loading" }
  | { kind: "hidden" }
  | { kind: "offer" }
  | { kind: "needs-install" }
  | { kind: "blocked" }
  | { kind: "on"; device: StoredDevice };

/**
 * What is in flight, and which control started it, so that control (and only
 * it) shows progress. Turning on can take seconds: permission prompt, loading
 * Firebase, registering with FCM.
 */
type Pending =
  | { action: "on" | "change"; target: "offer" | "custom" | number }
  | { action: "off"; target: "off" }
  | null;

type PickSource = "preset" | "custom";

const PENDING_MESSAGE: Record<"on" | "change" | "off", Phrase> = {
  on: "Turning on notifications. Allow them if your browser asks.",
  change: "Saving your new reminder time…",
  off: "Turning reminders off…",
};

const linkButton =
  "inline-flex min-h-11 touch-manipulation items-center px-2 text-[14px] font-semibold text-[#686863] underline-offset-2 hover:underline active:text-[#191919]";

function errorMessage(error: unknown, tx: (en: Phrase) => string): string {
  return error instanceof ReminderError ? error.message : tx("Something went wrong. Please try again.");
}

function initialView(): View {
  const device = loadStoredDevice();
  if (device) return { kind: "on", device };
  const support = detectReminderSupport();
  switch (support) {
    case "unsupported":
      return { kind: "hidden" };
    case "needs-install":
      return { kind: "needs-install" };
    case "denied":
      return { kind: "blocked" };
    case "available":
      return { kind: "offer" };
    default: {
      const exhaustive: never = support;
      return exhaustive;
    }
  }
}

export function DailyReminder({ practisedToday, status }: { practisedToday: boolean; status: DeviceStatus }) {
  const [view, setView] = useState<View>({ kind: "loading" });
  const [snoozed, setSnoozed] = useState(true);
  const [pending, setPending] = useState<Pending>(null);
  const busy = pending !== null;
  const [sheetOpen, setSheetOpen] = useState(false);
  const [suggested, setSuggested] = useState(19 * 60);
  const lang = useSiteLang();
  const tx = (en: Phrase, vars?: Record<string, string | number>) => phrase(en, lang, vars);

  useEffect(() => {
    /* eslint-disable-next-line react-hooks/set-state-in-effect -- permission, storage and the clock are only known after mount */
    setView(initialView());
    setSnoozed(isReminderSnoozed());
    setSuggested(suggestReminderMinute(new Date()));
  }, []);

  // Report progress (and the site language) whenever it changes, so tomorrow's reminder is skipped or worded right.
  const statusKey = `${lang}|${JSON.stringify(status)}`;
  const lastSynced = useRef<string | null>(null);
  const device = view.kind === "on" ? view.device : null;
  useEffect(() => {
    if (!device || lastSynced.current === statusKey) return;
    lastSynced.current = statusKey;
    void syncReminder(device, status).then((current) => {
      if (current === null) setView(initialView());
      else if (current !== device) setView({ kind: "on", device: current });
    });
  }, [device, status, statusKey]);

  const pickTarget = (minute: number, source: PickSource) => (source === "custom" ? ("custom" as const) : minute);

  const turnOn = async (minute: number, target: "offer" | "custom" | number) => {
    if (busy) return;
    setPending({ action: "on", target });
    try {
      const created = await enableReminder(minute, status);
      lastSynced.current = statusKey;
      setView({ kind: "on", device: created });
      setSheetOpen(false);
      toast.success(tx("Reminder on. See you tomorrow at {time}.", { time: formatReminderMinute(minute) }));
    } catch (error) {
      if (error instanceof ReminderError && error.code === "denied") setView({ kind: "blocked" });
      toast.error(errorMessage(error, tx));
    } finally {
      setPending(null);
    }
  };

  const changeTime = async (current: StoredDevice, minute: number, target: "custom" | number) => {
    if (busy) return;
    setPending({ action: "change", target });
    try {
      const updated = await changeReminderTime(current, minute);
      setView({ kind: "on", device: updated });
      setSheetOpen(false);
      toast.success(tx("Reminder moved to {time}.", { time: formatReminderMinute(minute) }));
    } catch (error) {
      if (error instanceof ReminderError && error.code === "gone") setView(initialView());
      toast.error(errorMessage(error, tx));
    } finally {
      setPending(null);
    }
  };

  const turnOff = async (current: StoredDevice) => {
    if (busy) return;
    setPending({ action: "off", target: "off" });
    try {
      await disableReminder(current);
      setSheetOpen(false);
      setSnoozed(true);
      setView(initialView());
      toast.success(tx("Reminder off. You won't get notifications from WortSchicht."));
    } catch (error) {
      toast.error(errorMessage(error, tx));
    } finally {
      setPending(null);
    }
  };

  const notNow = () => {
    snoozeReminderOffer();
    setSnoozed(true);
  };

  if (view.kind === "loading" || view.kind === "hidden") return null;

  if (view.kind === "on") {
    const current = view.device;
    return (
      <section aria-label={tx("Daily reminder")} lang={lang === "en" ? undefined : lang} className="flex flex-wrap items-center gap-x-2 gap-y-1 rounded-2xl border border-[#EAEAE5] bg-white px-4 py-2">
        <Bell size={17} className="shrink-0 text-[#2546E8]" aria-hidden />
        <p className="mr-auto text-[15px] text-[#2E2E2B]">
          {withNodes(tx("Daily reminder at {time}"), {
            time: <strong className="tabular-nums text-[#191919]">{formatReminderMinute(current.reminderMinute)}</strong>,
          })}
        </p>
        <button type="button" className={linkButton} onClick={() => setSheetOpen(true)} disabled={busy}>
          {tx("Change")}
        </button>
        <TimeSheet
          open={sheetOpen}
          onOpenChange={setSheetOpen}
          title={tx("Change your reminder")}
          selected={current.reminderMinute}
          pending={pending}
          onPick={(minute, source) => void changeTime(current, minute, pickTarget(minute, source))}
          onTurnOff={() => void turnOff(current)}
        />
      </section>
    );
  }

  // Every other state is an offer: only after today's practice, and not after "Not now".
  if (!practisedToday || snoozed) return null;

  if (view.kind === "needs-install") {
    return (
      <OfferCard title={tx("Get a daily reminder on your iPhone")} onDismiss={notNow}>
        <p className="mt-1.5 text-[15px] leading-relaxed text-[#4A4A46]">
          {tx("iPhones only send reminders from apps on the Home Screen. It takes ten seconds:")}
        </p>
        <ol className="mt-3 grid gap-2 text-[15px] text-[#2E2E2B]">
          <li className="flex items-center gap-2.5">
            <Share size={18} className="shrink-0 text-[#2546E8]" aria-hidden />
            <span>{withNodes(tx("Tap {share} at the bottom of Safari."), { share: <strong>{tx("Share")}</strong> })}</span>
          </li>
          <li className="flex items-center gap-2.5">
            <SquarePlus size={18} className="shrink-0 text-[#2546E8]" aria-hidden />
            <span>{withNodes(tx("Choose {add}."), { add: <strong>{tx("Add to Home Screen")}</strong> })}</span>
          </li>
          <li className="flex items-center gap-2.5">
            <BellRing size={18} className="shrink-0 text-[#2546E8]" aria-hidden />
            {tx("Open WortSchicht from your Home Screen and turn the reminder on here.")}
          </li>
        </ol>
      </OfferCard>
    );
  }

  if (view.kind === "blocked") {
    return (
      <OfferCard title={tx("Reminders are blocked")} onDismiss={notNow}>
        <p className="mt-1.5 text-[15px] leading-relaxed text-[#4A4A46]">
          {tx("Your browser blocks notifications from WortSchicht. To get one reminder a day, allow notifications for this site in your browser's site settings, then come back here.")}
        </p>
      </OfferCard>
    );
  }

  return (
    <OfferCard title={tx("Same time tomorrow?")} onDismiss={notNow}>
      <p className="mt-1.5 text-[15px] leading-relaxed text-[#4A4A46]">
        {tx("Get one reminder a day with the new word. It's skipped on days you've already practised, and you can turn it off anytime.")}
      </p>
      <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
        <button
          type="button"
          className={primaryButton}
          disabled={busy}
          aria-busy={pending?.target === "offer"}
          onClick={() => void turnOn(suggested, "offer")}
        >
          {pending?.target === "offer" ? (
            <>
              <Loader2 size={16} className="animate-spin motion-reduce:animate-none" aria-hidden /> {tx("Turning on…")}
            </>
          ) : (
            <>
              <BellRing size={16} aria-hidden /> {tx("Remind me at {time}", { time: formatReminderMinute(suggested) })}
            </>
          )}
        </button>
        <button type="button" className={secondaryButton} disabled={busy} onClick={() => setSheetOpen(true)}>
          {tx("Choose another time")}
        </button>
      </div>
      <p role="status" aria-live="polite" className="mt-2 min-h-5 text-[13px] text-[#686863]">
        {pending?.target === "offer" ? tx(PENDING_MESSAGE.on) : ""}
      </p>
      <TimeSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        title={tx("When should we remind you?")}
        selected={suggested}
        pending={pending}
        onPick={(minute, source) => void turnOn(minute, pickTarget(minute, source))}
      />
    </OfferCard>
  );
}

function OfferCard({ title, onDismiss, children }: { title: string; onDismiss: () => void; children: ReactNode }) {
  const lang = useSiteLang();
  return (
    <section aria-labelledby="daily-reminder-title" lang={lang === "en" ? undefined : lang} className={cn(card, "relative border-[#D6DDFB] bg-[#F7F9FF]")}>
      <button
        type="button"
        onClick={onDismiss}
        aria-label={phrase("Not now", lang)}
        className="absolute right-2 top-2 inline-flex h-11 w-11 touch-manipulation items-center justify-center rounded-full text-[#686863] hover:bg-[#EFF2FE] active:bg-[#E3E8FD]"
      >
        <X size={18} aria-hidden />
      </button>
      <h2 id="daily-reminder-title" className="pr-10 text-[19px] font-bold tracking-[-0.02em] text-[#191919]">
        {title}
      </h2>
      {children}
    </section>
  );
}

function TimeSheet({
  open,
  onOpenChange,
  title,
  selected,
  pending,
  onPick,
  onTurnOff,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  selected: number;
  pending: Pending;
  onPick: (minute: number, source: PickSource) => void;
  onTurnOff?: () => void;
}) {
  const [custom, setCustom] = useState(formatReminderMinute(selected));
  const customMinute = parseReminderTime(custom);
  const customValid = customMinute !== null && customMinute === clampReminderMinute(customMinute);
  const busy = pending !== null;
  const lang = useSiteLang();
  const tx = (en: Phrase, vars?: Record<string, string | number>) => phrase(en, lang, vars);
  const spinner = <Loader2 size={16} className="animate-spin motion-reduce:animate-none" aria-hidden />;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" showCloseButton={false} className="lp lp-bottom-sheet gap-0 border-0 p-0">
        <div className="lp-sheet mx-auto w-full max-w-lg" lang={lang === "en" ? undefined : lang}>
          <div className="lp-sheet__grip" aria-hidden />
          <div className="lp-sheet__head">
            <SheetTitle className="lp-bottom-sheet__title">{title}</SheetTitle>
            <SheetDescription className="sr-only">
              {tx("Pick a time between {from} and {to}.", {
                from: formatReminderMinute(REMINDER_MINUTE_MIN),
                to: formatReminderMinute(REMINDER_MINUTE_MAX),
              })}
            </SheetDescription>
            <SheetClose className="lp-sheet__close" aria-label={tx("Close")}>
              <X size={18} aria-hidden />
            </SheetClose>
          </div>
          <div className="lp-sheet__body">
            <div className="grid grid-cols-2 gap-2">
              {REMINDER_PRESETS.map((preset) => (
                <button
                  key={preset.minute}
                  type="button"
                  disabled={busy}
                  aria-pressed={preset.minute === selected}
                  aria-busy={pending?.target === preset.minute}
                  onClick={() => onPick(preset.minute, "preset")}
                  className={cn(
                    "flex min-h-14 touch-manipulation flex-col items-start justify-center rounded-xl border px-4 py-2 text-left active:bg-[#EDEDE8] disabled:opacity-60",
                    preset.minute === selected ? "border-[#2546E8] bg-[#EFF2FE]" : "border-[#EAEAE5] bg-white"
                  )}
                >
                  <span className="text-[17px] font-bold tabular-nums text-[#191919]">{formatReminderMinute(preset.minute)}</span>
                  <span className="flex items-center gap-1.5 text-[13px] text-[#686863]">
                    {pending?.target === preset.minute ? (
                      <>
                        {spinner} {tx("Saving…")}
                      </>
                    ) : (
                      anyPhrase(preset.label, lang)
                    )}
                  </span>
                </button>
              ))}
            </div>

            <form
              className="mt-4 flex items-end gap-2"
              onSubmit={(event) => {
                event.preventDefault();
                if (!busy && customValid && customMinute !== null) onPick(customMinute, "custom");
              }}
            >
              <label className="flex flex-1 flex-col gap-1 text-[14px] font-semibold text-[#2E2E2B]">
                {tx("Another time")}
                <input
                  type="time"
                  value={custom}
                  min={formatReminderMinute(REMINDER_MINUTE_MIN)}
                  max={formatReminderMinute(REMINDER_MINUTE_MAX)}
                  step={900}
                  enterKeyHint="done"
                  onChange={(event) => setCustom(event.target.value)}
                  aria-describedby="reminder-time-hint"
                  className="min-h-11 rounded-xl border border-[#EAEAE5] bg-white px-3 text-[16px] tabular-nums text-[#191919]"
                />
              </label>
              <button
                type="submit"
                className={cn(secondaryButton, "min-w-[8.5rem]")}
                disabled={busy || !customValid}
                aria-busy={pending?.target === "custom"}
              >
                {pending?.target === "custom" ? <>{spinner} {tx("Saving…")}</> : tx("Use this time")}
              </button>
            </form>
            <p role="status" aria-live="polite" className="mt-3 min-h-5 text-[14px] font-semibold text-[#2546E8]">
              {pending ? tx(PENDING_MESSAGE[pending.action]) : ""}
            </p>
            <p id="reminder-time-hint" className="mt-1 text-[13px] text-[#686863]">
              {tx("Between {from} and {to}. We never send anything at night.", {
                from: formatReminderMinute(REMINDER_MINUTE_MIN),
                to: formatReminderMinute(REMINDER_MINUTE_MAX),
              })}
            </p>

            {onTurnOff ? (
              <button
                type="button"
                disabled={busy}
                aria-busy={pending?.action === "off"}
                onClick={onTurnOff}
                className={cn(secondaryButton, "mt-5 w-full text-[#B42318]")}
              >
                {pending?.action === "off" ? spinner : <BellOff size={16} aria-hidden />}
                {tx(pending?.action === "off" ? "Turning off…" : "Turn off reminders")}
              </button>
            ) : null}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
