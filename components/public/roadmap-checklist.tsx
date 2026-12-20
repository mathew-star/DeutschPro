"use client";

import { useCallback, useSyncExternalStore } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { ROADMAP_STORAGE_KEY, parseDone, type RoadmapItem } from "@/lib/public/roadmap";
import { cn } from "@/lib/utils";
import { useSiteLang } from "@/lib/public/site-lang";
import { phrase } from "@/lib/public/phrases";
import { anyPhrase } from "@/lib/public/phrases";

const EVENT = "wortschicht-roadmap-change";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(ROADMAP_STORAGE_KEY);
  } catch {
    return null;
  }
}

/** Ticked roadmap items, kept in this browser only. Returns null until mounted. */
export function useRoadmapDone(): [Set<string> | null, (id: string) => void] {
  const raw = useSyncExternalStore(subscribe, readRaw, () => undefined);
  const done = raw === undefined ? null : parseDone(raw);

  const toggle = useCallback((id: string) => {
    const next = parseDone(readRaw());
    if (next.has(id)) next.delete(id);
    else next.add(id);
    try {
      window.localStorage.setItem(ROADMAP_STORAGE_KEY, JSON.stringify([...next]));
    } catch {
      // Storage can be blocked (private mode); the tick just won't be kept.
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return [done, toggle];
}

/** A tickable list of grammar or vocabulary items for one level. */
export function RoadmapChecklist({ items, lessons = true }: { items: RoadmapItem[]; lessons?: boolean }) {
  const [done, toggle] = useRoadmapDone();
  const lang = useSiteLang();
  return (
    <ul className="m-0 grid list-none gap-2 p-0">
      {items.map((item) => {
        const checked = done?.has(item.id) ?? false;
        return (
          <li key={item.id} className="flex items-center gap-2 rounded-xl border border-[#EAEAE5] bg-white px-3 py-2">
            <button
              type="button"
              role="checkbox"
              aria-checked={checked}
              aria-label={phrase('Mark "{title}" as learned', lang, { title: anyPhrase(item.title, lang) })}
              onClick={() => toggle(item.id)}
              className="-my-1 -ml-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg"
            >
              <span
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-lg border-2 transition-colors",
                  checked ? "border-[#16A06A] bg-[#16A06A] text-white" : "border-[#D6D6CF] bg-white text-transparent",
                )}
              >
                <Check size={16} strokeWidth={3} aria-hidden />
              </span>
            </button>
            <span className={cn("min-w-0 flex-1 text-[15px] text-[#191919]", checked && "text-[#8A8A84] line-through")}>
              {anyPhrase(item.title, lang)}
            </span>
            {item.href ? (
              <Link
                href={item.href}
                className="shrink-0 rounded-full bg-[#EFF2FE] px-3 py-1 text-[13px] font-semibold text-[#2546E8] hover:bg-[#DCE3FC]"
              >
                {phrase("Lesson", lang)}
              </Link>
            ) : lessons ? (
              <span className="shrink-0 rounded-full bg-[#F3F1EC] px-3 py-1 text-[12px] font-medium text-[#8A8A84]">
                {phrase("Lesson soon", lang)}
              </span>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

/** "3 of 15 done" plus a bar, for one level. */
export function RoadmapProgress({ ids, color }: { ids: string[]; color: string }) {
  const [done] = useRoadmapDone();
  const lang = useSiteLang();
  const count = done ? ids.filter((id) => done.has(id)).length : 0;
  const pct = ids.length ? Math.round((count / ids.length) * 100) : 0;
  return (
    <div className="flex items-center gap-3" aria-live="polite">
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#EFEDE7]">
        <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: color }} />
      </div>
      <span className="shrink-0 text-[13px] font-semibold text-[#4A4A46]">
        {phrase("{count} of {total} learned", lang, { count, total: ids.length })}
      </span>
    </div>
  );
}
