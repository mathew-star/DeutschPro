import { Check } from "lucide-react";
import { splitBold } from "@/lib/public/grammar";
import { cn } from "@/lib/utils";

/** Small shared pieces of the /today page. */

export const BLUE = "#2546E8";
export const card = "rounded-2xl border border-[#EAEAE5] bg-white p-5 sm:p-7 shadow-[0_1px_2px_rgba(25,25,25,0.05)]";
export const primaryButton =
  "inline-flex min-h-11 touch-manipulation items-center justify-center gap-2 rounded-xl bg-[#2546E8] px-5 text-[15px] font-semibold text-white transition-colors hover:bg-[#1C3AD2] active:bg-[#1830B0] disabled:opacity-60";
export const secondaryButton =
  "inline-flex min-h-11 touch-manipulation items-center justify-center gap-2 rounded-xl border border-[#EAEAE5] bg-white px-4 text-[15px] font-semibold text-[#191919] hover:bg-[#F5F5F1] active:bg-[#EDEDE8]";

export const whatsappHref = (text: string) => `https://wa.me/?text=${encodeURIComponent(text)}`;

/** Renders **bold** markers from question and explanation text. */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {splitBold(text).map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : <span key={i}>{part}</span>))}
    </>
  );
}

export function StepLabel({ n, title, done, id }: { n: number; title: string; done: boolean; id: string }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[13px] font-bold",
          done ? "bg-[#157A45] text-white" : "bg-[#EFF2FE] text-[#2546E8]"
        )}
        aria-hidden
      >
        {done ? <Check size={16} /> : n}
      </span>
      <h2 id={id} className="text-[19px] font-bold tracking-[-0.02em] text-[#191919]">
        {title}
        {done ? <span className="sr-only"> (done today)</span> : null}
      </h2>
    </div>
  );
}

export function GoalRing({ done, total }: { done: number; total: number }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  const filled = (done / total) * c;
  return (
    <div className="relative h-16 w-16 shrink-0" aria-hidden>
      <svg viewBox="0 0 64 64" className="h-16 w-16 -rotate-90">
        <circle cx="32" cy="32" r={r} fill="none" stroke="#EAEAE5" strokeWidth="7" />
        <circle
          cx="32"
          cy="32"
          r={r}
          fill="none"
          stroke={done === total ? "#157A45" : BLUE}
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={`${filled} ${c}`}
          className="transition-[stroke-dasharray] duration-500 motion-reduce:transition-none"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-[15px] font-bold tabular-nums text-[#191919]">
        {done}/{total}
      </span>
    </div>
  );
}
