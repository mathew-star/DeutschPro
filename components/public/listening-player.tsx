"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight, Play, RotateCcw, Square } from "lucide-react";
import { t } from "@/lib/design/tokens";
import { canSpeak, pickGermanVoice } from "@/lib/public/speech";

const subscribe = () => () => {};

const SPEEDS = [
  { label: "Slow", rate: 0.7 },
  { label: "Normal", rate: 0.9 },
] as const;

/**
 * Plays a story with the text hidden, one sentence per utterance (browsers cut
 * off long speech). The learner can play everything, step back or forward a
 * sentence, repeat the current one, and slow it down.
 */
export function ListeningPlayer({ sentences }: { sentences: string[] }) {
  const supported = useSyncExternalStore(subscribe, canSpeak, () => false);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [rate, setRate] = useState<number>(SPEEDS[1].rate);
  const [plays, setPlays] = useState(0);
  // Each start bumps the run id; callbacks from a cancelled run see a stale id and do nothing.
  const run = useRef(0);

  useEffect(
    () => () => {
      run.current += 1;
      window.speechSynthesis?.cancel();
    },
    []
  );

  if (!supported) {
    return (
      <p className="text-[14px]" style={{ color: t.ink }}>
        Your browser can&apos;t play German audio. Try Chrome, Edge or Safari, or read the story instead.
      </p>
    );
  }

  const speakFrom = (start: number, continuous: boolean, speed = rate) => {
    const synth = window.speechSynthesis;
    const id = ++run.current;
    synth.cancel();
    const voice = pickGermanVoice(synth.getVoices());

    const say = (i: number) => {
      if (id !== run.current) return;
      if (i >= sentences.length) {
        setPlaying(false);
        setIndex(0);
        return;
      }
      setIndex(i);
      const u = new SpeechSynthesisUtterance(sentences[i]);
      u.lang = "de-DE";
      u.rate = speed;
      if (voice) u.voice = voice;
      u.onend = () => {
        if (id !== run.current) return;
        if (continuous) say(i + 1);
        else setPlaying(false);
      };
      u.onerror = () => {
        if (id === run.current) setPlaying(false);
      };
      synth.speak(u);
    };

    setPlaying(true);
    setPlays((n) => n + 1);
    say(start);
  };

  const stop = () => {
    run.current += 1;
    window.speechSynthesis.cancel();
    setPlaying(false);
  };

  const step = (delta: number) => {
    const next = Math.min(sentences.length - 1, Math.max(0, index + delta));
    speakFrom(next, false);
  };

  const changeSpeed = (r: number) => {
    setRate(r);
    if (playing) speakFrom(index, true, r);
  };

  const btn = "inline-flex items-center justify-center gap-2 text-[13px] font-semibold disabled:opacity-40";
  const ghost = { background: t.paper, color: t.ink, border: `1px solid ${t.line}` };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={playing ? stop : () => speakFrom(index, true)}
          className={`${btn} px-5 py-3`}
          style={{ background: playing ? t.signalDark : t.signal, color: t.prose, minWidth: 170 }}
          aria-pressed={playing}
        >
          {playing ? <Square size={15} aria-hidden /> : <Play size={16} aria-hidden />}
          {playing ? "Stop" : index > 0 ? "Continue" : plays > 0 ? "Play again" : "Play the story"}
        </button>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => step(-1)}
            disabled={index === 0}
            className={`${btn} w-11 h-11`}
            style={ghost}
            aria-label="Previous sentence"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => speakFrom(index, false)}
            className={`${btn} h-11 px-3`}
            style={ghost}
          >
            <RotateCcw size={15} aria-hidden /> Repeat
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            disabled={index >= sentences.length - 1}
            className={`${btn} w-11 h-11`}
            style={ghost}
            aria-label="Next sentence"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div>
        <div className="flex gap-1" aria-hidden>
          {sentences.map((_, i) => (
            <span
              key={i}
              className="h-1.5 flex-1"
              style={{ background: i < index ? t.ink : i === index && (playing || index > 0) ? t.signal : t.line }}
            />
          ))}
        </div>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono-tag text-[11px]" style={{ color: t.graphite }} aria-live="polite">
            Sentence {index + 1} of {sentences.length}
          </p>
          <div className="flex items-center gap-1" role="group" aria-label="Speed">
            {SPEEDS.map((s) => (
              <button
                key={s.label}
                type="button"
                onClick={() => changeSpeed(s.rate)}
                className="px-3 py-1.5 font-mono-tag text-[11px] uppercase"
                style={
                  rate === s.rate
                    ? { background: t.signal, color: t.prose, border: `1px solid ${t.signal}` }
                    : { background: "transparent", color: t.graphite, border: `1px solid ${t.line}` }
                }
                aria-pressed={rate === s.rate}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
