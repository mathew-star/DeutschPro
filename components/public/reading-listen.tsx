"use client";

import { BookOpenText } from "lucide-react";
import { StoryAudioBar, useSentenceSpeech } from "@/components/public/story-audio";
import { cn } from "@/lib/utils";
import { useSiteLang } from "@/lib/public/site-lang";
import { phrase } from "@/lib/public/phrases";

interface ReadingStoryCardProps {
  /** Story text grouped into paragraphs, each split into speakable sentences. */
  paragraphs: string[][];
  accent: string;
}

/**
 * Displays the German story with an integrated audio player and live
 * sentence-by-sentence highlighting when playing.
 */
export function ReadingStoryCard({ paragraphs, accent }: ReadingStoryCardProps) {
  const lang = useSiteLang();
  const uiLang = lang === "en" ? undefined : lang;
  const sentences = paragraphs.flat();
  const speech = useSentenceSpeech(sentences);
  const isAudioOpen = speech.supported && speech.status !== "idle";

  let cursor = 0;

  return (
    <article
      className="rounded-[20px] border border-[#EAEAE5] bg-white p-5 sm:p-8 shadow-[0_1px_2px_rgba(25,25,25,0.05),0_10px_28px_-10px_rgba(25,25,25,0.12)]"
      lang="de"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#EAEAE5]">
        <div className="flex items-center gap-2.5">
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFF2FE]"
            style={{ color: accent }}
            aria-hidden
          >
            <BookOpenText size={17} />
          </span>
          <div>
            <p lang={uiLang ?? "en"} className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#686863]">
              {phrase("Read the story", lang)}
            </p>
            {speech.supported ? (
              <p lang={uiLang ?? "en"} className="text-[12px] text-[#686863]">
                {isAudioOpen
                  ? phrase("Tap any sentence below to jump", lang)
                  : phrase("Tap any sentence or press listen", lang)}
              </p>
            ) : null}
          </div>
        </div>

        {speech.supported && !isAudioOpen ? (
          <StoryAudioBar speech={speech} total={sentences.length} collapsible />
        ) : null}
      </div>

      {isAudioOpen ? (
        <div className="mt-5">
          <StoryAudioBar
            speech={speech}
            total={sentences.length}
            currentSentence={sentences[speech.index]}
          />
        </div>
      ) : null}

      <div className="mt-6 space-y-4">
        {paragraphs.map((para, pi) => (
          <p key={pi} className="text-[17px] leading-[1.8] text-[#191919]">
            {para.map((sentence, si) => {
              const idx = cursor++;
              const isCurrent = isAudioOpen && speech.index === idx;
              if (!speech.supported) {
                return (
                  <span key={idx}>
                    {sentence}
                    {si < para.length - 1 ? " " : ""}
                  </span>
                );
              }
              return (
                <span key={idx}>
                  <span
                    role="button"
                    tabIndex={0}
                    onClick={() => speech.playFrom(idx, true)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        speech.playFrom(idx, true);
                      }
                    }}
                    aria-label={phrase("Listen to sentence {n}: {s}", lang, { n: idx + 1, s: sentence })}
                    aria-current={isCurrent ? "true" : undefined}
                    className={cn(
                      "story-sentence story-sentence--interactive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2546E8]",
                      isCurrent && "story-sentence--active"
                    )}
                  >
                    {sentence}
                  </span>
                  {si < para.length - 1 ? " " : ""}
                </span>
              );
            })}
          </p>
        ))}
      </div>
    </article>
  );
}

/** Backwards-compatible standalone audio button/bar wrapper. */
export function ReadingListen({ sentences }: { sentences: string[] }) {
  const speech = useSentenceSpeech(sentences);
  if (!speech.supported) return null;
  return <StoryAudioBar speech={speech} total={sentences.length} collapsible />;
}
