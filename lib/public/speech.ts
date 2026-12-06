/**
 * German pronunciation via the browser's built-in speech synthesis.
 * Free, needs no audio files, and works offline where the OS ships a
 * German voice. Every function degrades to a no-op when unsupported.
 */

function synth(): SpeechSynthesis | null {
  return typeof window !== "undefined" && "speechSynthesis" in window
    ? window.speechSynthesis
    : null;
}

export function canSpeak(): boolean {
  return synth() !== null;
}

/** Prefers a German voice; voices load asynchronously in some browsers. */
export function pickGermanVoice(voices: readonly SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  const german = voices.filter((v) => v.lang.toLowerCase().replace("_", "-").startsWith("de"));
  return (
    german.find((v) => v.lang.toLowerCase().replace("_", "-") === "de-de" && v.localService) ??
    german.find((v) => v.lang.toLowerCase().replace("_", "-") === "de-de") ??
    german[0] ??
    null
  );
}

export function speakGerman(text: string, rate = 0.9): void {
  const s = synth();
  if (!s || !text.trim()) return;
  s.cancel(); // a new tap interrupts the previous word
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "de-DE";
  u.rate = rate;
  const voice = pickGermanVoice(s.getVoices());
  if (voice) u.voice = voice;
  s.speak(u);
}
