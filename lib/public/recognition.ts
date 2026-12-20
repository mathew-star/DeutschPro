/**
 * Minimal typing and helpers for the browser's Web Speech recognition API,
 * which TypeScript's DOM lib does not ship. Chrome, Edge and Safari support
 * it; Firefox does not, so callers need a fallback.
 */

export interface RecognitionAlternative {
  transcript: string;
}
export interface RecognitionResult extends ArrayLike<RecognitionAlternative> {
  isFinal?: boolean;
}
export interface RecognitionEvent {
  results: ArrayLike<RecognitionResult>;
}
export interface Recognition {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  onresult: ((e: RecognitionEvent) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}
export type RecognitionCtor = new () => Recognition;

export function recognitionCtor(): RecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: RecognitionCtor;
    webkitSpeechRecognition?: RecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

/** For useSyncExternalStore: support never changes while the page is open. */
export const subscribeRecognition = () => () => {};
export const canRecognise = () => recognitionCtor() !== null;

/** Learner-facing text for the recogniser's error codes (English keys of the phrasebook). */
export const RECOGNITION_ERRORS: Record<string, string> = {
  "not-allowed":
    "Microphone access was blocked. Allow the microphone for this site in your browser settings, then try again.",
  "service-not-allowed":
    "Microphone access was blocked. Allow the microphone for this site in your browser settings, then try again.",
  "no-speech": "We didn't hear anything. Hold the phone closer and speak after you tap the button.",
  "audio-capture": "No microphone was found. Check that one is connected.",
  network: "Speech recognition needs an internet connection. Check your connection and try again.",
};
export const RECOGNITION_FALLBACK_ERROR = "Something went wrong with the microphone. Please try again.";
