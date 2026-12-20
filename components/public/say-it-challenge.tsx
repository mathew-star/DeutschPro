"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Check, Download, Mic, MicOff, RotateCcw, Share2, Square, Volume2 } from "lucide-react";
import { SpeakButton } from "@/components/public/speak-button";
import {
  bestAttempt,
  challengePath,
  recognitionCandidates,
  scoreVerdict,
  shareChallengeText,
  stepPieces,
  type SayItChallenge,
} from "@/lib/public/challenge";
import { speakGerman } from "@/lib/public/speech";
import { SITE_URL } from "@/lib/public/site-url";
import { cn } from "@/lib/utils";
import { useSiteLang } from "@/lib/public/site-lang";
import { phrase, type Phrase } from "@/lib/public/phrases";
import { anyPhrase } from "@/lib/public/phrases";
import { withNodes } from "@/components/site/tx";

const BLUE = "#2546E8";
const ORANGE = "#FF633D";
const STEP_COLORS = ["#2546E8", "#FF633D", "#16A06A", "#8B4DE8", "#E0A800"];
const card = "rounded-2xl border border-[#EAEAE5] bg-white p-5 sm:p-7 shadow-[0_1px_2px_rgba(25,25,25,0.05)]";

/* Minimal typing for the Web Speech recognition API, which TypeScript's DOM lib does not ship. */
interface RecognitionAlternative {
  transcript: string;
}
interface RecognitionEvent {
  results: ArrayLike<ArrayLike<RecognitionAlternative>>;
}

/** Stop listening this long after the last thing heard, so a short pause doesn't cut the learner off. */
const SILENCE_MS = 2000;
/** Never listen longer than this, in case the browser never goes quiet. */
const MAX_LISTEN_MS = 15000;
interface Recognition {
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
type RecognitionCtor = new () => Recognition;

function recognitionCtor(): RecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: RecognitionCtor;
    webkitSpeechRecognition?: RecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

const subscribe = () => () => {};
const canRecognise = () => recognitionCtor() !== null;

type Target = "word" | "sentence";
type Attempt = { score: number; heard: string };
type MicState = "idle" | "listening" | "error";

const ERROR_TEXT: Record<string, string> = {
  "not-allowed":
    "Microphone access was blocked. Allow the microphone for this site in your browser settings, then try again.",
  "service-not-allowed":
    "Microphone access was blocked. Allow the microphone for this site in your browser settings, then try again.",
  "no-speech": "We didn't hear anything. Hold the phone closer and speak after you tap the button.",
  "audio-capture": "No microphone was found. Check that one is connected.",
  network: "Speech recognition needs an internet connection. Check your connection and try again.",
};

/** Shows one step of the word, each piece in the colour of the step that added it. */
function ChainWord({ challenge, upTo }: { challenge: SayItChallenge; upTo: number }) {
  return (
    <span lang="de">
      {stepPieces(challenge.steps, upTo).map((piece, i) => (
        <span key={i}>
          {i > 0 ? <wbr /> : null}
          <span style={{ color: STEP_COLORS[piece.step % STEP_COLORS.length] }}>{piece.text}</span>
        </span>
      ))}
    </span>
  );
}

function ScoreRing({ score }: { score: number }) {
  const r = 34;
  const c = 2 * Math.PI * r;
  const color = score >= 90 ? "#157A45" : score >= 75 ? BLUE : score >= 50 ? "#A56518" : "#C42B1C";
  return (
    <div className="relative h-20 w-20 shrink-0" aria-hidden>
      <svg viewBox="0 0 80 80" className="h-20 w-20 -rotate-90">
        <circle cx="40" cy="40" r={r} fill="none" stroke="#EAEAE5" strokeWidth="8" />
        <circle
          cx="40"
          cy="40"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={`${(score / 100) * c} ${c}`}
          className="transition-all duration-700"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-[18px] font-bold tabular-nums tracking-[-0.03em] text-[#191919]">
        {score}%
      </span>
    </div>
  );
}

/** Draws a 1080×1920 Story image with the learner's score, in the brand colours. */
function drawStory(challenge: SayItChallenge, score: number): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  const font = (weight: number, size: number) => `${weight} ${size}px system-ui, -apple-system, "Segoe UI", sans-serif`;

  ctx.fillStyle = "#F6F1E7";
  ctx.fillRect(0, 0, 1080, 1920);
  for (const [x, y, rad, color] of [
    [80, 120, 520, "rgba(37,70,232,0.28)"],
    [1000, 1820, 560, "rgba(255,99,61,0.28)"],
  ] as const) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
    g.addColorStop(0, color);
    g.addColorStop(1, "rgba(246,241,231,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 1080, 1920);
  }

  const centre = (text: string, y: number, f: string, color: string, maxWidth = 960) => {
    ctx.font = f;
    const width = ctx.measureText(text).width;
    ctx.save();
    ctx.translate(540, y);
    if (width > maxWidth) ctx.scale(maxWidth / width, maxWidth / width);
    ctx.fillStyle = color;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 0, 0);
    ctx.restore();
  };

  centre("WortSchicht", 200, font(800, 48), "#191919");
  centre("I TOOK THE GERMAN CHALLENGE 🇩🇪", 330, font(800, 46), ORANGE);
  centre(challenge.word, 560, font(900, 130), BLUE);
  centre(`= ${challenge.en}`, 680, font(600, 50), "#4A4A46");

  ctx.beginPath();
  ctx.arc(540, 1020, 220, 0, Math.PI * 2);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  ctx.lineWidth = 30;
  ctx.strokeStyle = "#EAEAE5";
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(540, 1020, 220, -Math.PI / 2, -Math.PI / 2 + (score / 100) * Math.PI * 2);
  ctx.strokeStyle = score >= 75 ? BLUE : ORANGE;
  ctx.lineCap = "round";
  ctx.stroke();
  centre(`${score}%`, 1030, font(900, 130), "#191919", 360);

  centre(
    scoreVerdict(score)
      .title.replace(/[^\p{L}\p{N}!.\s]/gu, "")
      .trim(),
    1340,
    font(900, 90),
    "#191919",
  );
  centre("Can you beat me? 👇", 1460, font(700, 56), "#4A4A46");

  const url = `${SITE_URL.replace(/^https?:\/\//, "")}${challengePath(challenge.slug)}`;
  ctx.font = font(700, 46);
  const w = Math.min(ctx.measureText(url).width + 100, 1000);
  ctx.fillStyle = BLUE;
  ctx.beginPath();
  ctx.roundRect(540 - w / 2, 1580, w, 110, 55);
  ctx.fill();
  centre(url, 1636, font(700, 46), "#FFFFFF", w - 60);
  return canvas;
}

async function shareStoryImage(challenge: SayItChallenge, score: number): Promise<void> {
  const canvas = drawStory(challenge, score);
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob) return;
  const file = new File([blob], `wortschicht-${challenge.slug}-${score}.png`, {
    type: "image/png",
  });
  if (typeof navigator !== "undefined" && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({
        files: [file],
        title: "My WortSchicht challenge score",
      });
      return;
    } catch {
      /* cancelled or refused: fall back to a download */
    }
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = file.name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function SayItChallengeRunner({ challenge }: { challenge: SayItChallenge }) {
  const supported = useSyncExternalStore(subscribe, canRecognise, () => false);
  const [revealed, setRevealed] = useState(0);
  const [mic, setMic] = useState<MicState>("idle");
  const [target, setTarget] = useState<Target>("word");
  const [error, setError] = useState("");
  const [attempts, setAttempts] = useState<Partial<Record<Target, Attempt>>>({});
  const recRef = useRef<Recognition | null>(null);
  const timers = useRef<{ silence?: ReturnType<typeof setTimeout>; max?: ReturnType<typeof setTimeout> }>({});

  const clearTimers = () => {
    clearTimeout(timers.current.silence);
    clearTimeout(timers.current.max);
  };

  useEffect(
    () => () => {
      clearTimeout(timers.current.silence);
      clearTimeout(timers.current.max);
      recRef.current?.abort();
    },
    [],
  );

  const lang = useSiteLang();
  const tx = (en: Phrase, vars?: Record<string, string | number>) => phrase(en, lang, vars);
  const shareUrl = `${SITE_URL}${challengePath(challenge.slug)}`;
  const best = Math.max(attempts.word?.score ?? 0, attempts.sentence?.score ?? 0);

  const playStep = (i: number) => {
    setRevealed((r) => Math.max(r, i));
    speakGerman(challenge.steps[i].de, 0.8);
  };

  const record = (which: Target) => {
    const Ctor = recognitionCtor();
    if (!Ctor) return;
    clearTimers();
    recRef.current?.abort();
    const rec = new Ctor();
    rec.lang = "de-DE";
    // Keep listening through short pauses; we stop after a moment of silence,
    // or when the learner taps stop. Stopping at the first pause cut off the last word.
    rec.interimResults = true;
    rec.continuous = true;
    rec.maxAlternatives = 5;
    const text = which === "word" ? challenge.word : challenge.sentenceDe;
    let heard: string[][] = [];
    rec.onresult = (e) => {
      heard = Array.from(e.results, (r) => Array.from(r, (a) => a.transcript));
      clearTimeout(timers.current.silence);
      timers.current.silence = setTimeout(() => rec.stop(), SILENCE_MS);
    };
    rec.onerror = (e) => {
      if (e.error === "aborted") return;
      clearTimers();
      setError(ERROR_TEXT[e.error] ?? "Something went wrong with the microphone. Please try again.");
      setMic("error");
    };
    rec.onend = () => {
      clearTimers();
      if (recRef.current !== rec) return;
      const candidates = recognitionCandidates(heard);
      if (candidates.length > 0) setAttempts((prev) => ({ ...prev, [which]: bestAttempt(text, candidates) }));
      setMic((m) => (m === "listening" ? "idle" : m));
    };
    recRef.current = rec;
    setTarget(which);
    setError("");
    setMic("listening");
    try {
      rec.start();
      timers.current.max = setTimeout(() => rec.stop(), MAX_LISTEN_MS);
    } catch {
      setMic("error");
      setError("The microphone could not start. Please try again.");
    }
  };

  const stop = () => recRef.current?.stop();

  return (
    <div className="space-y-6" lang={lang === "en" ? undefined : lang}>
      {/* Step 1: build the word */}
      <section className={card} aria-labelledby="build">
        <div className="mb-5 flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EFF2FE] text-[13px] font-bold text-[#2546E8]">
            1
          </span>
          <h2 id="build" className="text-[19px] font-bold tracking-[-0.02em] text-[#191919]">
            {tx("Build the word, step by step")}
          </h2>
        </div>
        <p className="mb-4 text-[14px] text-[#686863]">{tx("Tap each step to hear it. Say it out loud after the voice.")}</p>

        <ol className="space-y-2.5">
          {challenge.steps.map((s, i) => (
            <li key={s.de}>
              <button
                type="button"
                onClick={() => playStep(i)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors",
                  i <= revealed ? "border-[#DCE3FC] bg-[#F7F8FE]" : "border-[#EAEAE5] bg-white hover:bg-[#F5F5F1]",
                )}
              >
                <Volume2 size={18} className="shrink-0 text-[#2546E8]" aria-hidden />
                <span className="min-w-0 flex-1">
                  <span className="block text-[20px] font-bold tracking-[-0.01em] sm:text-[24px]">
                    <ChainWord challenge={challenge} upTo={i} />
                  </span>
                  <span className="block text-[14px] text-[#686863]">= {s.en}</span>
                </span>
                {i < revealed ? <Check size={16} className="shrink-0 text-[#157A45]" aria-label={tx("Heard")} /> : null}
              </button>
            </li>
          ))}
        </ol>
        <p className="mt-4 rounded-xl bg-[#FFF5EC] p-3 text-[14px] text-[#4A4A46]">💡 {challenge.context}</p>
      </section>

      {/* Step 2: say it */}
      <section className={card} aria-labelledby="say">
        <div className="mb-5 flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EFF2FE] text-[13px] font-bold text-[#2546E8]">
            2
          </span>
          <h2 id="say" className="text-[19px] font-bold tracking-[-0.02em] text-[#191919]">
            {tx("Now you say it")}
          </h2>
        </div>

        {!supported ? (
          <p className="rounded-xl bg-[#F5F5F1] p-4 text-[14px] text-[#4A4A46]">
            <MicOff size={16} className="mr-1.5 inline" aria-hidden />
            {withNodes(
              tx(
                "This browser can't listen to your voice. Open this page in {chrome} (Android or computer) or {safari} (iPhone) to get your score. You can still practise with the audio above.",
              ),
              { chrome: <strong>Chrome</strong>, safari: <strong>Safari</strong> },
            )}
          </p>
        ) : (
          <div className="space-y-4">
            {(["word", "sentence"] as const).map((which) => {
              const text = which === "word" ? challenge.word : challenge.sentenceDe;
              const attempt = attempts[which];
              const listening = mic === "listening" && target === which;
              const verdict = attempt ? scoreVerdict(attempt.score) : null;
              return (
                <div key={which} className="rounded-xl border border-[#EAEAE5] p-4">
                  <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#686863]">
                    {tx(which === "word" ? "Level 1 · The word" : "Level 2 · The real sentence")}
                  </p>
                  <div className="mt-1 flex items-start gap-1">
                    <p className="min-w-0 flex-1 break-words text-[20px] font-bold text-[#191919]" lang="de">
                      {text}
                    </p>
                    <SpeakButton text={text} label={tx("Listen to {word}", { word: text })} color={BLUE} size={18} rate={0.85} />
                  </div>
                  {which === "sentence" ? <p className="text-[14px] text-[#686863]">{challenge.sentenceEn}</p> : null}

                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    {listening ? (
                      <button
                        type="button"
                        onClick={stop}
                        className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#C42B1C] px-5 text-[14px] font-semibold text-white"
                      >
                        <Square size={14} /> {tx("Listening… tap to stop")}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => record(which)}
                        disabled={mic === "listening"}
                        className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#2546E8] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#1C3AD2] disabled:opacity-50"
                      >
                        {attempt ? <RotateCcw size={15} /> : <Mic size={15} />}{" "}
                        {tx(attempt ? "Try again" : "Record yourself")}
                      </button>
                    )}
                    {attempt && !listening ? (
                      // Next to the score, so it can be shared without scrolling past the phone tab bar.
                      <button
                        type="button"
                        onClick={() => void shareStoryImage(challenge, best)}
                        className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#EAEAE5] px-4 text-[14px] font-semibold text-[#191919] transition-colors hover:bg-[#F5F5F1]"
                      >
                        <Share2 size={15} /> {tx("Share score")}
                      </button>
                    ) : null}
                  </div>

                  {attempt && verdict ? (
                    <div className="mt-4 flex items-center gap-4" aria-live="polite">
                      <ScoreRing score={attempt.score} />
                      <div className="min-w-0">
                        <p className="text-[18px] font-bold text-[#191919]" lang="de">
                          {verdict.title}
                        </p>
                        <p className="text-[14px] text-[#4A4A46]">{anyPhrase(verdict.note, lang)}</p>
                        <p className="mt-1 break-words text-[13px] text-[#8A8A84]">
                          {tx("We heard:")} <span lang="de">„{attempt.heard || "…"}“</span>
                        </p>
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
            {error ? (
              <p role="alert" className="rounded-xl bg-[#FDECEA] p-3 text-[14px] text-[#8C1D12]">
                {anyPhrase(error, lang)}
              </p>
            ) : null}
            <p className="text-[12px] text-[#8A8A84]">
              {tx("Your voice is checked by your browser's speech recognition. WortSchicht doesn't record or store it.")}
            </p>
          </div>
        )}
      </section>

      {/* Step 3: share */}
      {best > 0 ? (
        <section className={cn(card, "text-center")} aria-labelledby="share">
          <h2 id="share" className="text-[19px] font-bold tracking-[-0.02em] text-[#191919]">
            {tx("Your best: {n}% 🏆", { n: best })}
          </h2>
          <p className="mt-1 text-[14px] text-[#686863]">{tx("Challenge your friends. Who can say it better?")}</p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => void shareStoryImage(challenge, best)}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#2546E8] px-5 text-[14px] font-semibold text-white hover:bg-[#1C3AD2]"
            >
              <Download size={15} /> {tx("Story image")}
            </button>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(shareChallengeText(challenge, best, shareUrl))}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#EAEAE5] px-4 text-[14px] font-semibold text-[#191919] hover:bg-[#F5F5F1]"
            >
              <Share2 size={15} /> {tx("Share on WhatsApp")}
            </a>
          </div>
        </section>
      ) : null}
    </div>
  );
}
