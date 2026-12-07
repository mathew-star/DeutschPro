"use client";

import { useSyncExternalStore } from "react";
import { Volume2 } from "lucide-react";
import { canSpeak, speakGerman } from "@/lib/public/speech";

const subscribe = () => () => {};

interface SpeakButtonProps {
  text: string;
  /** Accessible name, e.g. "Listen to die Nadel". */
  label: string;
  color: string;
  size?: number;
  /** Slower rate suits single words; sentences read at a natural pace. */
  rate?: number;
  className?: string;
}

/** Renders nothing on the server or where speech synthesis is unavailable. */
export function SpeakButton({ text, label, color, size = 14, rate, className }: SpeakButtonProps) {
  const supported = useSyncExternalStore(subscribe, canSpeak, () => false);
  if (!supported) return null;

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        speakGerman(text, rate);
      }}
      aria-label={label}
      title={label}
      className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg p-1.5 transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 sm:min-h-0 sm:min-w-0 ${className ?? ""}`}
      style={{ color }}
    >
      <Volume2 size={size} aria-hidden />
    </button>
  );
}
