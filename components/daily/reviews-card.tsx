"use client";

import Link from "next/link";
import { ArrowRight, Layers, Target } from "lucide-react";
import { listName, type DueList } from "@/lib/public/daily";
import { useSiteLang } from "@/lib/public/site-lang";
import { phrase, type Phrase } from "@/lib/public/phrases";
import { anyPhrase } from "@/lib/public/phrases";
import { professionName } from "@/lib/public/profession-names";
import { withNodes } from "@/components/site/tx";
import { StepLabel, card, primaryButton } from "@/components/daily/ui";

/** Flashcard reviews due in this browser (reviews still live locally; see the plan's follow-ups). */
export function ReviewsCard({ due, done, onOpen, vocabHref }: { due: DueList[]; done: boolean; onOpen: () => void; vocabHref: string }) {
  const total = due.reduce((sum, l) => sum + l.due, 0);
  const lang = useSiteLang();
  const tx = (en: Phrase, vars?: Record<string, string | number>) => phrase(en, lang, vars);
  const name = (href: string) => {
    const en = listName(href);
    const slug = href.split("/").filter(Boolean).pop() ?? "";
    const prof = professionName(slug, en, lang);
    return prof !== en ? prof : anyPhrase(en, lang);
  };
  return (
    <section className={card} aria-labelledby="reviews-title" lang={lang === "en" ? undefined : lang}>
      <StepLabel id="reviews-title" n={3} title={tx(total > 0 ? "Words to review today" : "Learn new words")} done={done} />
      {total > 0 ? (
        <>
          <p className="mb-4 text-[15px] text-[#4A4A46]">
            {withNodes(
              tx(total === 1 ? "{n} flashcard word is due. Reviewing at the right time is how words stay in your head." : "{n} flashcard words are due. Reviewing at the right time is how words stay in your head."),
              { n: <strong className="text-[#191919]">{total}</strong> },
            )}
          </p>
          <ul className="flex flex-col gap-2.5">
            {due.map((list) => (
              <li key={list.href}>
                <Link
                  href={`${list.href}#flashcards`}
                  onClick={onOpen}
                  className="flex min-h-12 items-center gap-3 rounded-xl border border-[#EAEAE5] px-4 py-3 hover:border-[#D6D6CF] hover:bg-[#F5F5F1] active:bg-[#EDEDE8]"
                >
                  <Layers size={17} className="text-[#2546E8]" aria-hidden />
                  <span className="flex-1 text-[15px] font-semibold text-[#191919]">{name(list.href)}</span>
                  <span className="rounded-full bg-[#FFF1E6] px-2.5 py-0.5 text-[12px] font-bold text-[#E8590C]">{tx("{n} due", { n: list.due })}</span>
                  <ArrowRight size={15} className="text-[#686863]" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <>
          <p className="mb-4 text-[15px] text-[#4A4A46]">
            {tx("No words are due right now. Open the word list for your job and do 10 flashcards. WortSchicht brings each word back just before you forget it.")}
          </p>
          <Link href={vocabHref} onClick={onOpen} className={primaryButton}>
            <Target size={16} aria-hidden /> {tx("Open my word list")}
          </Link>
        </>
      )}
    </section>
  );
}
