"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Play, Square, Volume2 } from "lucide-react";
import { t } from "@/lib/design/tokens";
import { canSpeak } from "@/lib/public/speech";
import { splitSentences } from "@/lib/public/reading";
import { useSiteLang } from "@/lib/public/site-lang";
import { phrase, type Phrase } from "@/lib/public/phrases";
import type { ExamAudio as ExamAudioData } from "@/lib/public/exam";

const subscribe = () => () => {};

function germanVoices(): SpeechSynthesisVoice[] {
  return window.speechSynthesis
    .getVoices()
    .filter((v) => v.lang.toLowerCase().replace("_", "-").startsWith("de"));
}

/**
 * Exam audio: a limited number of plays, no transcript, no pausing to replay a
 * sentence. Dialogue speakers get different voices where the device has them,
 * otherwise a different pitch.
 */
export function ExamAudio({ audio, label }: { audio: ExamAudioData; label: string }) {
  const lang = useSiteLang();
  const tx = (en: Phrase, vars?: Record<string, string | number>) => phrase(en, lang, vars);
  const supported = useSyncExternalStore(subscribe, canSpeak, () => false);
  const [used, setUsed] = useState(0);
  const [playing, setPlaying] = useState(false);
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
      <p className="text-[14px]" style={{ color: t.signalDark }}>
        Your browser can&apos;t play German audio. Please use Chrome, Edge or Safari for the listening part.
      </p>
    );
  }

  const left = audio.plays - used;
  const speakers = [...new Set(audio.lines.map((l) => l.speaker ?? ""))];

  const play = () => {
    if (left <= 0) return;
    const synth = window.speechSynthesis;
    const id = ++run.current;
    synth.cancel();
    const voices = germanVoices();
    const utterances = audio.lines.flatMap((line) => {
      const who = speakers.indexOf(line.speaker ?? "");
      return splitSentences(line.text).map((sentence) => {
        const u = new SpeechSynthesisUtterance(sentence);
        u.lang = "de-DE";
        u.rate = 0.9;
        if (voices.length > 0) u.voice = voices[who % voices.length];
        // With one voice on the device, a lower and a higher pitch tell the speakers apart.
        if (speakers.length > 1 && voices.length < 2) u.pitch = who % 2 === 0 ? 1.15 : 0.8;
        return u;
      });
    });
    utterances.forEach((u, i) => {
      u.onerror = () => {
        if (id === run.current) setPlaying(false);
      };
      if (i === utterances.length - 1) {
        u.onend = () => {
          if (id === run.current) setPlaying(false);
        };
      }
      synth.speak(u);
    });
    setUsed((n) => n + 1);
    setPlaying(true);
  };

  const stop = () => {
    run.current += 1;
    window.speechSynthesis.cancel();
    setPlaying(false);
  };

  return (
    <div
      className="flex flex-wrap items-center gap-3 p-4"
      style={{ background: t.paperRaised, border: `1px solid ${t.line}` }}
    >
      <Volume2 size={18} style={{ color: t.graphite }} aria-hidden />
      <span className="font-mono-tag text-[11px] uppercase" style={{ color: t.graphite }}>
        {label}
      </span>
      <button
        type="button"
        onClick={playing ? stop : play}
        disabled={!playing && left <= 0}
        className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold disabled:opacity-40 disabled:cursor-not-allowed"
        style={{ background: playing ? t.signalDark : t.signal, color: t.prose }}
      >
        {playing ? <Square size={14} aria-hidden /> : <Play size={15} aria-hidden />}
        {tx(playing ? "Stop" : used === 0 ? "Play" : "Play again")}
      </button>
      <span className="font-mono-tag text-[11px]" style={{ color: t.graphite }} aria-live="polite">
        {left > 0 ? tx(left === 1 ? "{n} play left" : "{n} plays left", { n: left }) : tx("No plays left")}
      </span>
    </div>
  );
}
