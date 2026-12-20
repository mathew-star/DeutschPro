"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Pause, Play, RotateCcw, SkipBack, SkipForward, Square, Volume2 } from "lucide-react";
import { canSpeak, pickGermanVoice } from "@/lib/public/speech";
import { cn } from "@/lib/utils";
import { useSiteLang } from "@/lib/public/site-lang";
import { phrase } from "@/lib/public/phrases";

const subscribe = () => () => {};

export const AUDIO_SPEEDS = [
  { label: "0.75×", name: "Slow", rate: 0.75 },
  { label: "0.9×", name: "Normal", rate: 0.9 },
  { label: "1.05×", name: "Natural", rate: 1.05 },
] as const;

export type AudioStatus = "idle" | "playing" | "paused";

export interface SentenceSpeechState {
  supported: boolean;
  status: AudioStatus;
  index: number;
  rate: number;
  plays: number;
  playFrom: (start: number, continuous?: boolean, speed?: number) => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
  step: (delta: -1 | 1) => void;
  repeat: () => void;
  changeSpeed: (rate: number) => void;
}

/**
 * Sentence-by-sentence German speech playback controller.
 * Speaking one sentence per utterance avoids browser length cutoffs (Chrome ~15s)
 * and lets pause/resume stay reliable without using buggy speechSynthesis.pause().
 */
export function useSentenceSpeech(sentences: string[]): SentenceSpeechState {
  const supported = useSyncExternalStore(subscribe, canSpeak, () => false);
  const [status, setStatus] = useState<AudioStatus>("idle");
  const [index, setIndex] = useState(0);
  const [rate, setRate] = useState<number>(AUDIO_SPEEDS[1].rate);
  const [plays, setPlays] = useState(0);
  const runRef = useRef(0);

  useEffect(() => {
    if (supported) {
      window.speechSynthesis?.getVoices();
    }
    return () => {
      runRef.current += 1;
      window.speechSynthesis?.cancel();
    };
  }, [supported]);

  const playFrom = (start: number, continuous = true, speed = rate) => {
    if (!supported || sentences.length === 0) return;
    const synth = window.speechSynthesis;
    const id = ++runRef.current;
    synth.cancel();
    const voice = pickGermanVoice(synth.getVoices());

    const say = (i: number) => {
      if (id !== runRef.current) return;
      if (i >= sentences.length) {
        setStatus("idle");
        setIndex(0);
        return;
      }
      setIndex(i);
      const u = new SpeechSynthesisUtterance(sentences[i]);
      u.lang = "de-DE";
      u.rate = speed;
      if (voice) u.voice = voice;
      u.onend = () => {
        if (id !== runRef.current) return;
        if (continuous) say(i + 1);
        else setStatus("paused");
      };
      u.onerror = () => {
        if (id === runRef.current) setStatus("idle");
      };
      synth.speak(u);
    };

    setStatus("playing");
    setPlays((n) => n + 1);
    say(Math.min(sentences.length - 1, Math.max(0, start)));
  };

  const pause = () => {
    if (!supported) return;
    runRef.current += 1;
    window.speechSynthesis.cancel();
    setStatus("paused");
  };

  const resume = () => {
    playFrom(index, true, rate);
  };

  const stop = () => {
    if (!supported) return;
    runRef.current += 1;
    window.speechSynthesis.cancel();
    setStatus("idle");
    setIndex(0);
  };

  const step = (delta: -1 | 1) => {
    const next = Math.min(sentences.length - 1, Math.max(0, index + delta));
    playFrom(next, status === "playing", rate);
  };

  const repeat = () => {
    playFrom(index, status === "playing", rate);
  };

  const changeSpeed = (nextRate: number) => {
    setRate(nextRate);
    if (status === "playing") {
      playFrom(index, true, nextRate);
    }
  };

  return {
    supported,
    status,
    index,
    rate,
    plays,
    playFrom,
    pause,
    resume,
    stop,
    step,
    repeat,
    changeSpeed,
  };
}

function Equalizer({ playing }: { playing: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex h-4 items-end gap-[2.5px]",
        !playing && "story-eq--paused"
      )}
      aria-hidden
    >
      <span className="story-eq-bar w-[2.5px] h-full rounded-full bg-[#2546E8]" />
      <span className="story-eq-bar w-[2.5px] h-full rounded-full bg-[#2546E8]" />
      <span className="story-eq-bar w-[2.5px] h-full rounded-full bg-[#2546E8]" />
      <span className="story-eq-bar w-[2.5px] h-full rounded-full bg-[#2546E8]" />
    </span>
  );
}

interface StoryAudioBarProps {
  speech: SentenceSpeechState;
  total: number;
  currentSentence?: string;
  /** When false, renders the full player bar immediately (used on Listening pages). */
  collapsible?: boolean;
  /** Hide the preview quote on Listening pages so the text stays hidden. */
  showCurrentPreview?: boolean;
}

/**
 * Interactive German audio player with animated status, pause/resume,
 * sentence step controls, clickable progress track, and speed selector.
 */
export function StoryAudioBar({
  speech,
  total,
  currentSentence,
  collapsible = false,
  showCurrentPreview = false,
}: StoryAudioBarProps) {
  const { status, index, rate, plays, playFrom, pause, resume, stop, step, repeat, changeSpeed } = speech;
  const lang = useSiteLang();
  const uiLang = lang === "en" ? undefined : lang;
  const active = status !== "idle";
  const isPlaying = status === "playing";

  if (collapsible && !active) {
    return (
      <button
        type="button"
        onClick={() => playFrom(0, true)}
        className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#2546E8] px-4 py-2.5 text-[13px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_1px_2px_rgba(22,45,158,0.28)] transition-colors hover:bg-[#1C3AD2] active:translate-y-px"
      >
        <Volume2 size={16} aria-hidden />
        <span lang={uiLang ?? "en"}>{plays > 0 ? phrase("Listen again", lang) : phrase("Listen to story", lang)}</span>
      </button>
    );
  }

  return (
    <div
      lang={uiLang ?? "en"}
      className="rounded-2xl border border-[#DCE3FC] bg-[#EFF2FE]/70 p-4 sm:p-5"
      role="region"
      aria-label={phrase("Story audio player", lang)}
    >
      {/* Status + Speed row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white border border-[#DCE3FC]">
            <Equalizer playing={isPlaying} />
          </span>
          <div className="min-w-0">
            <p className="text-[13px] font-semibold text-[#191919] leading-tight">
              {isPlaying
                ? phrase("Listening in German", lang)
                : status === "paused"
                  ? phrase("Audio paused", lang)
                  : phrase("Ready to listen", lang)}
            </p>
            <p className="text-[12px] text-[#4A4A46] tabular-nums" aria-live="polite">
              {phrase("Sentence {n} of {total}", lang, { n: index + 1, total })}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 rounded-xl border border-[#EAEAE5] bg-white p-1" role="group" aria-label="Playback speed">
          {AUDIO_SPEEDS.map((s) => {
            const selected = rate === s.rate;
            return (
              <button
                key={s.label}
                type="button"
                onClick={() => changeSpeed(s.rate)}
                aria-pressed={selected}
                title={`${phrase(s.name, lang)} (${s.label})`}
                className={cn(
                  "min-h-8 rounded-lg px-2.5 py-1 text-[12px] font-semibold tabular-nums transition-colors",
                  selected ? "bg-[#191919] text-white" : "text-[#4A4A46] hover:bg-[#F5F5F1] hover:text-[#191919]"
                )}
              >
                {s.label}
              </button>
            );
          })}
        </div>
      </div>

      {showCurrentPreview && currentSentence ? (
        <p className="mt-3 truncate rounded-xl bg-white/80 px-3 py-2 text-[13px] text-[#4A4A46] border border-[#DCE3FC]/80" lang="de">
          “{currentSentence}”
        </p>
      ) : null}

      {/* Clickable sentence progress track */}
      <div className="mt-2 flex gap-1.5 overflow-x-auto" role="group" aria-label="Jump to sentence">
        {Array.from({ length: total }, (_, i) => {
          const passed = i < index;
          const current = i === index && (active || index > 0);
          return (
            <button
              key={i}
              type="button"
              onClick={() => playFrom(i, true)}
              aria-label={phrase("Play from sentence {n}", lang, { n: i + 1 })}
              aria-current={current ? "step" : undefined}
              className="group flex min-h-11 min-w-11 flex-1 items-center py-2.5 cursor-pointer bg-transparent"
            >
              <span
                className={cn(
                  "block h-2 w-full rounded-full transition-colors",
                  current
                    ? "bg-[#2546E8]"
                    : passed
                      ? "bg-[#191919]"
                      : "bg-[#D6D6CF] group-hover:bg-[#686863]"
                )}
              />
            </button>
          );
        })}
      </div>

      {/* Transport controls */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={isPlaying ? pause : status === "paused" ? resume : () => playFrom(index, true)}
            className="inline-flex min-h-11 min-w-[132px] items-center justify-center gap-2 rounded-xl bg-[#2546E8] px-4 py-2.5 text-[13px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_1px_2px_rgba(22,45,158,0.28)] transition-colors hover:bg-[#1C3AD2] active:translate-y-px"
            aria-pressed={isPlaying}
          >
            {isPlaying ? (
              <>
                <Pause size={15} aria-hidden /> {phrase("Pause", lang)}
              </>
            ) : (
              <>
                <Play size={15} aria-hidden /> {status === "paused"
                  ? phrase("Resume", lang)
                  : plays > 0
                    ? phrase("Play again", lang)
                    : phrase("Play story", lang)}
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => step(-1)}
            disabled={index === 0}
            aria-label={phrase("Previous sentence", lang)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D6D6CF] bg-white text-[#191919] transition-colors hover:bg-[#F5F5F1] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <SkipBack size={16} aria-hidden />
          </button>

          <button
            type="button"
            onClick={repeat}
            aria-label={phrase("Repeat current sentence", lang)}
            className="inline-flex min-h-11 min-w-11 justify-center items-center gap-1.5 rounded-xl border border-[#D6D6CF] bg-white px-3 text-[13px] font-medium text-[#191919] transition-colors hover:bg-[#F5F5F1]"
          >
            <RotateCcw size={14} aria-hidden />
            <span className="hidden sm:inline">Repeat</span>
          </button>

          <button
            type="button"
            onClick={() => step(1)}
            disabled={index >= total - 1}
            aria-label={phrase("Next sentence", lang)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D6D6CF] bg-white text-[#191919] transition-colors hover:bg-[#F5F5F1] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <SkipForward size={16} aria-hidden />
          </button>
        </div>

        {active ? (
          <button
            type="button"
            onClick={stop}
            aria-label={phrase("Stop audio", lang)}
            className="inline-flex min-h-11 min-w-11 justify-center items-center gap-1.5 rounded-xl border border-[#D6D6CF] bg-white px-3.5 text-[13px] font-medium text-[#4A4A46] transition-colors hover:bg-[#F5F5F1] hover:text-[#191919]"
          >
            <Square size={13} aria-hidden /> Stop
          </button>
        ) : null}
      </div>
    </div>
  );
}
