"use client";

import { useState, useTransition } from "react";
import { BriefcaseBusiness, Check } from "lucide-react";
import { toast } from "sonner";
import { setDailyProfessionAction } from "@/lib/account/actions";
import { useSiteLang } from "@/lib/public/site-lang";
import { phrase, type Phrase } from "@/lib/public/phrases";
import { professionName } from "@/lib/public/profession-names";
import { cn } from "@/lib/utils";
import { card, primaryButton } from "@/components/daily/ui";

export interface ProfessionOption {
  id: string;
  name: string;
  slug?: string;
}

const GENERAL = "general";

/**
 * Picks the job that today's words come from. Saves to the same profile field
 * as the account page. A native select opens the phone's own picker sheet.
 */
export function ProfessionPicker({
  professions,
  currentId,
  started,
  onSaved,
  variant,
}: {
  professions: ProfessionOption[];
  currentId: string | null;
  /** Today's set is already in progress, so a change applies from tomorrow. */
  started: boolean;
  onSaved: () => void;
  variant: "prompt" | "chip";
}) {
  const [open, setOpen] = useState(variant === "prompt");
  const [value, setValue] = useState(currentId ?? "");
  const [pending, startTransition] = useTransition();
  const current = professions.find((p) => p.id === currentId);
  const lang = useSiteLang();
  const tx = (en: Phrase, vars?: Record<string, string | number>) => phrase(en, lang, vars);
  const nameOf = (p: ProfessionOption) => (p.slug ? professionName(p.slug, p.name, lang) : p.name);

  const save = () =>
    startTransition(async () => {
      const id = value && value !== GENERAL ? value : null;
      const result = await setDailyProfessionAction(id);
      if (!result.ok) {
        toast.error(result.error);
        return;
      }
      toast.success(tx(started ? "Saved. Your new daily words start tomorrow." : "Saved. Here are today's words for your job."));
      if (variant === "chip") setOpen(false);
      onSaved();
    });

  if (variant === "chip" && !open) {
    return (
      <div className="flex flex-wrap items-center gap-2 text-[14px] text-[#4A4A46]" lang={lang === "en" ? undefined : lang}>
        <BriefcaseBusiness size={16} className="text-[#2546E8]" aria-hidden />
        <span>
          {tx("Daily set for:")} <strong className="text-[#191919]">{current ? nameOf(current) : tx("General German")}</strong>
        </span>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="min-h-11 touch-manipulation px-2 font-semibold text-[#2546E8] underline-offset-2 hover:underline"
        >
          {tx("Change")}
        </button>
      </div>
    );
  }

  return (
    <section aria-labelledby="pick-job" className={cn(card, variant === "prompt" && "border-[#C9D2FA] bg-[#F7F8FE]")} lang={lang === "en" ? undefined : lang}>
      <h2 id="pick-job" className="flex items-center gap-2 text-[18px] font-bold text-[#191919]">
        <BriefcaseBusiness size={19} className="text-[#2546E8]" aria-hidden />
        {tx(variant === "prompt" ? "Get daily words for your job" : "Change your daily words")}
      </h2>
      <p className="mt-1.5 text-[15px] text-[#4A4A46]">
        {tx("Choose your profession and every day's word and questions come from your work.")}
        {variant === "prompt" ? tx(" Today you're practising general German.") : ""}
      </p>
      <form
        className="mt-4 flex flex-col gap-2.5 sm:flex-row"
        onSubmit={(event) => {
          event.preventDefault();
          save();
        }}
      >
        <label htmlFor="daily-profession" className="sr-only">
          {tx("Your profession")}
        </label>
        <select
          id="daily-profession"
          value={value || (variant === "chip" ? GENERAL : "")}
          onChange={(event) => setValue(event.target.value)}
          className="min-h-11 flex-1 rounded-xl border border-[#D6D6CF] bg-white px-3 text-[16px] text-[#191919] focus-visible:outline-2 focus-visible:outline-[#2546E8]"
          required
        >
          {variant === "prompt" ? (
            <option value="" disabled>
              {tx("Choose your profession…")}
            </option>
          ) : null}
          <option value={GENERAL}>{tx("General German (no profession)")}</option>
          {professions.map((p) => (
            <option key={p.id} value={p.id}>
              {nameOf(p)}
            </option>
          ))}
        </select>
        <button type="submit" disabled={pending || !value} className={primaryButton}>
          <Check size={16} aria-hidden /> {tx(pending ? "Saving…" : "Save")}
        </button>
        {variant === "chip" ? (
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="min-h-11 touch-manipulation px-3 text-[14px] font-semibold text-[#686863]"
          >
            {tx("Cancel")}
          </button>
        ) : null}
      </form>
      <p className="mt-2.5 text-[12px] text-[#686863]">{tx("You can change it any time here or in your account.")}</p>
    </section>
  );
}
