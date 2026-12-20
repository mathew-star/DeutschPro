import { beforeEach, describe, expect, it, vi } from "vitest";

const groqConversation = vi.fn();
vi.mock("@/lib/ai/groq", () => ({ groqConversation: (...args: unknown[]) => groqConversation(...args) }));

import { getExamSection } from "@/lib/public/exam";
import { SPEAKING_LIMITS, speakingRequestSchema, speakingTranscript, turnCount } from "@/lib/public/exam/speaking";
import { markSpeaking, speakingSystemPrompt } from "@/lib/public/exam/speaking-service";

const reply = {
  scores: { task: 4, coherence: 3, vocabulary: 4, grammar: 3 },
  pointsCovered: [true, true, false, true],
  summary: "Gute Vorschläge.",
  corrections: [],
  improved: "– Wie wäre es mit Freitag?",
  tip: "Reagieren Sie auf Max.",
};

const b1 = getExamSection("b1-1", "sprechen")!.section.speaking!;
const dialogue = b1.find((t) => t.kind === "dialogue")!;
const monologue = b1.find((t) => t.kind === "monologue")!;

describe("speakingRequestSchema", () => {
  it("accepts answers and defaults the language", () => {
    const r = speakingRequestSchema.parse({ mock: "b1-1", answers: [{ taskId: "b1-1-s1", turns: ["Hallo Max"] }] });
    expect(r.lang).toBe("en");
  });

  it("rejects repeats, too many turns, long turns and extra keys", () => {
    const ok = { mock: "b1-1", answers: [{ taskId: "b1-1-s1", turns: ["a"] }] };
    expect(speakingRequestSchema.safeParse({ ...ok, answers: [ok.answers[0], ok.answers[0]] }).success).toBe(false);
    expect(
      speakingRequestSchema.safeParse({ ...ok, answers: [{ taskId: "b1-1-s1", turns: Array(7).fill("a") }] }).success,
    ).toBe(false);
    expect(
      speakingRequestSchema.safeParse({
        ...ok,
        answers: [{ taskId: "b1-1-s1", turns: ["x".repeat(SPEAKING_LIMITS.maxCharsPerTurn + 1)] }],
      }).success,
    ).toBe(false);
    expect(speakingRequestSchema.safeParse({ ...ok, extra: 1 }).success).toBe(false);
    expect(speakingRequestSchema.safeParse({ ...ok, answers: [] }).success).toBe(false);
  });
});

describe("speakingTranscript", () => {
  it("interleaves examiner lines and answers in a dialogue", () => {
    const text = speakingTranscript(dialogue, ["Ja, gern.", ""]);
    expect(text.startsWith(`Prüfer/in: ${dialogue.examiner![0]}\nKandidat/in: Ja, gern.`)).toBe(true);
    expect(text).toContain("Kandidat/in: (nothing said)");
    expect(turnCount(dialogue)).toBe(dialogue.examiner!.length);
  });

  it("is the answer itself in a monologue", () => {
    expect(speakingTranscript(monologue, ["  Ich finde das gut.  "])).toBe("Ich finde das gut.");
    expect(turnCount(monologue)).toBe(1);
  });
});

describe("speakingSystemPrompt", () => {
  it("tells the AI it reads a speech transcript and names the level", () => {
    const p = speakingSystemPrompt("ml", "C1");
    expect(p).toMatch(/transcript/i);
    expect(p).toMatch(/pronunciation/i);
    expect(p).toContain("C1");
  });
});

describe("markSpeaking", () => {
  beforeEach(() => groqConversation.mockReset());

  it("marks spoken answers and skips silent ones", async () => {
    groqConversation.mockResolvedValue(JSON.stringify(reply));
    const result = await markSpeaking({
      mock: "b1-1",
      answers: [
        { taskId: dialogue.id, turns: ["Freitag passt gut.", "Ich bringe Kuchen mit."] },
        { taskId: monologue.id, turns: [""] },
      ],
    });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(groqConversation).toHaveBeenCalledTimes(1);
    expect(result.feedback.map((f) => f.written)).toEqual([true, false]);
    const call = groqConversation.mock.calls[0][0] as { system: string; turns: { content: string }[] };
    expect(call.system).not.toContain("Kuchen");
    expect(call.turns[0].content).toContain("Kandidat/in: Ich bringe Kuchen mit.");
  });

  it("refuses unknown tasks, too many turns and mocks without speaking", async () => {
    expect(await markSpeaking({ mock: "b1-1", answers: [{ taskId: "b1-1-w1", turns: ["a"] }] })).toEqual({
      ok: false,
      reason: "unknown-task",
    });
    expect(await markSpeaking({ mock: "b1-1", answers: [{ taskId: monologue.id, turns: ["a", "b"] }] })).toEqual({
      ok: false,
      reason: "unknown-task",
    });
    expect(await markSpeaking({ mock: "zz-9", answers: [{ taskId: "x", turns: ["a"] }] })).toEqual({
      ok: false,
      reason: "unknown-mock",
    });
    expect(groqConversation).not.toHaveBeenCalled();
  });

  it("reports the model as unavailable when it gives no answer", async () => {
    groqConversation.mockResolvedValue(null);
    const result = await markSpeaking({ mock: "a1-1", answers: [{ taskId: "a1-1-s1", turns: ["Ich heiße Ana."] }] });
    expect(result).toEqual({ ok: false, reason: "model-unavailable" });
  });
});
