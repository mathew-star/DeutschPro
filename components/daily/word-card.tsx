import { Check, Share2 } from "lucide-react";
import type { DailyWordSnapshot } from "@/lib/daily/schemas";
import { DAILY_PATH } from "@/lib/public/daily";
import { SITE_URL } from "@/lib/public/site-url";
import { useSiteLang } from "@/lib/public/site-lang";
import { phrase, type Phrase } from "@/lib/public/phrases";
import { SpeakButton } from "@/components/public/speak-button";
import { BLUE, StepLabel, card, primaryButton, secondaryButton, whatsappHref } from "@/components/daily/ui";

export function WordCard({
  word,
  trackName,
  learned,
  onLearned,
}: {
  word: DailyWordSnapshot | null;
  trackName: string;
  learned: boolean;
  onLearned: () => void;
}) {
  const lang = useSiteLang();
  const tx = (en: Phrase, vars?: Record<string, string | number>) => phrase(en, lang, vars);
  if (!word) {
    return (
      <section className={card} aria-labelledby="wotd-title" lang={lang === "en" ? undefined : lang}>
        <StepLabel id="wotd-title" n={1} title={tx("Word of the day")} done={false} />
        <p className="text-[15px] text-[#4A4A46]">{tx("Today's word isn't ready yet. The questions below are.")}</p>
      </section>
    );
  }

  const label = `${word.article} ${word.noun}`;
  const share = `German word of the day: ${label} = ${word.en}.\n„${word.sentenceDe}“\nLearn one job word a day, free: ${SITE_URL}${DAILY_PATH}`;

  return (
    <section className={card} aria-labelledby="wotd-title" lang={lang === "en" ? undefined : lang}>
      <StepLabel id="wotd-title" n={1} title={tx("Word of the day")} done={learned} />
      <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#686863]">{trackName}</p>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <p className="break-words text-[clamp(1.75rem,8vw,2.15rem)] font-bold leading-tight tracking-[-0.03em] text-[#191919]" lang="de">
          <span className="text-[#2546E8]">{word.article}</span> {word.noun}
        </p>
        <SpeakButton text={label} label={tx("Listen to {word}", { word: label })} color={BLUE} size={20} rate={0.8} />
      </div>
      {word.ipa ? <p className="mt-0.5 text-[14px] text-[#8A8A84]">{word.ipa}</p> : null}
      <p className="mt-1 text-[17px] text-[#4A4A46]">{word.en}</p>

      <div className="mt-5 rounded-xl bg-[#F7F8FE] p-4">
        <div className="flex items-start gap-1">
          <p className="flex-1 text-[16px] font-semibold text-[#191919]" lang="de">
            {word.sentenceDe}
          </p>
          <SpeakButton text={word.sentenceDe} label={tx("Listen to the example sentence")} color={BLUE} size={16} />
        </div>
        {word.sentenceEn ? <p className="mt-1 text-[14px] text-[#686863]">{word.sentenceEn}</p> : null}
      </div>

      <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center">
        {learned ? (
          <span className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-[#157A45]">
            <Check size={16} aria-hidden /> {tx("Learned today")}
          </span>
        ) : (
          <button type="button" onClick={onLearned} className={primaryButton}>
            <Check size={16} aria-hidden /> {tx("I learned it")}
          </button>
        )}
        <a href={whatsappHref(share)} target="_blank" rel="noopener noreferrer" className={secondaryButton}>
          <Share2 size={15} aria-hidden /> {tx("Share on WhatsApp")}
        </a>
      </div>
    </section>
  );
}
