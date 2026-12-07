"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Square, Volume2 } from "lucide-react";
import { t } from "@/lib/design/tokens";
import { canSpeak, pickGermanVoice } from "@/lib/public/speech";

const subscribe = () => () => {};

/**
 * Reads a whole story aloud, one sentence per utterance so browsers that cut
 * off long speech (Chrome, after about 15 seconds) still read to the end.
 * Renders nothing on the server or where speech synthesis is unavailable.
 */
export function ReadingListen({ sentences }: { sentences: string[] }) {
  const supported = useSyncExternalStore(subscribe, canSpeak, () => false);
  const [playing, setPlaying] = useState(false);

  // Stop speaking when the reader leaves the page.
  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  if (!supported) return null;

  const stop = () => {
    window.speechSynthesis.cancel();
    setPlaying(false);
  };

  const play = () => {
    const synth = window.speechSynthesis;
    synth.cancel();
    const voice = pickGermanVoice(synth.getVoices());
    sentences.forEach((sentence, i) => {
      const u = new SpeechSynthesisUtterance(sentence);
      u.lang = "de-DE";
      u.rate = 0.85;
      if (voice) u.voice = voice;
      if (i === sentences.length - 1) u.onend = () => setPlaying(false);
      u.onerror = () => setPlaying(false);
      synth.speak(u);
    });
    setPlaying(true);
  };

  return (
    <button
      type="button"
      onClick={playing ? stop : play}
      className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold"
      style={{ background: playing ? t.signalDark : t.signal, color: t.prose }}
      aria-pressed={playing}
    >
      {playing ? <Square size={14} aria-hidden /> : <Volume2 size={15} aria-hidden />}
      {playing ? "Stop" : "Listen to the story"}
    </button>
  );
}
