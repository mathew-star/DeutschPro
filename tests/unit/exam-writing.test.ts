import { beforeEach, describe, expect, it, vi } from "vitest";

const groqConversation = vi.fn();
vi.mock("@/lib/ai/groq", () => ({ groqConversation: (...args: unknown[]) => groqConversation(...args) }));

import {
  MAX_TASK_SCORE,
  countWords,
  emptyFeedback,
  parseWritingFeedback,
  writingRequestSchema,
} from "@/lib/public/exam/writing";
import { markWriting, writingMaxTokens, writingSystemPrompt } from "@/lib/public/exam/writing-service";

const reply = {
  scores: { task: 4, coherence: 3, vocabulary: 4, grammar: 3 },
  pointsCovered: [true, false, true],
  summary: "Good email. Add a suggestion to meet.",
  corrections: [{ original: "ich habe gegangen", corrected: "ich bin gegangen", explanation: "gehen uses sein." }],
  improved: "Liebe Maria,\nwir sind nach Heidelberg gefahren.",
  tip: "Use weil to give reasons.",
};

describe("parseWritingFeedback", () => {
  it("reads a clean JSON reply and totals the scores", () => {
    const f = parseWritingFeedback(JSON.stringify(reply), "t1", 3)!;
    expect(f.total).toBe(14);
    expect(f.pointsCovered).toEqual([true, false, true]);
    expect(f.corrections).toHaveLength(1);
    expect(f.written).toBe(true);
  });

  it("tolerates text around the JSON, clamps scores and pads points", () => {
    const raw = `Here you go:\n${JSON.stringify({ ...reply, scores: { task: 9, coherence: -2, vocabulary: "4", grammar: 2.6 }, pointsCovered: [true] })}\nThanks`;
    const f = parseWritingFeedback(raw, "t1", 3)!;
    expect(f.scores).toEqual({ task: 5, coherence: 0, vocabulary: 4, grammar: 3 });
    expect(f.total).toBeLessThanOrEqual(MAX_TASK_SCORE);
    expect(f.pointsCovered).toEqual([true, false, false]);
  });

  it("treats the string 'false' as not covered", () => {
    const f = parseWritingFeedback(JSON.stringify({ ...reply, pointsCovered: ["false", "true", 1] }), "t1", 3)!;
    expect(f.pointsCovered).toEqual([false, true, false]);
  });

  it("drops empty or unchanged corrections and caps them at six", () => {
    const corrections = [
      { original: "a", corrected: "a", explanation: "same" },
      { original: "", corrected: "x", explanation: "" },
      ...Array.from({ length: 8 }, (_, i) => ({ original: `w${i}`, corrected: `r${i}`, explanation: "" })),
    ];
    const f = parseWritingFeedback(JSON.stringify({ ...reply, corrections }), "t1", 3)!;
    expect(f.corrections).toHaveLength(6);
    expect(f.corrections[0].original).toBe("w0");
  });

  it("returns null when there is no JSON", () => {
    expect(parseWritingFeedback("Sorry, I cannot help.", "t1", 3)).toBeNull();
    expect(parseWritingFeedback("{not json}", "t1", 3)).toBeNull();
  });
});

describe("writing request and helpers", () => {
  it("validates the request", () => {
    expect(writingRequestSchema.safeParse({ mock: "b1-1", answers: [{ taskId: "b1-1-w1", text: "Hallo" }] }).success).toBe(true);
    expect(writingRequestSchema.safeParse({ mock: "b1-1", answers: [] }).success).toBe(false);
    expect(writingRequestSchema.safeParse({ mock: "B1 1", answers: [{ taskId: "x", text: "" }] }).success).toBe(false);
    expect(
      writingRequestSchema.safeParse({ mock: "b1-1", answers: [{ taskId: "b1-1-w1", text: "x".repeat(3001) }] }).success
    ).toBe(false);
  });

  it("rejects repeated task ids, which would each cost an AI call", () => {
    const answers = Array.from({ length: 5 }, () => ({ taskId: "b1-1-w1", text: "Hallo" }));
    expect(writingRequestSchema.safeParse({ mock: "b1-1", answers }).success).toBe(false);
  });

  it("counts words and builds empty feedback", () => {
    expect(countWords("  Liebe Maria,\n wie geht's?  ")).toBe(4);
    expect(countWords("   ")).toBe(0);
    expect(emptyFeedback("t", 2)).toMatchObject({ written: false, total: 0, pointsCovered: [false, false] });
  });
});

describe("markWriting", () => {
  beforeEach(() => groqConversation.mockReset());

  it("marks written texts with the AI and skips empty ones", async () => {
    groqConversation.mockResolvedValue(JSON.stringify(reply));
    const result = await markWriting({
      mock: "b1-1",
      answers: [
        { taskId: "b1-1-w1", text: "Liebe Maria, wir haben einen Ausflug gemacht." },
        { taskId: "b1-1-w2", text: "" },
        { taskId: "b1-1-w3", text: "Sehr geehrte Damen und Herren, ich kann morgen nicht kommen." },
      ],
    });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(groqConversation).toHaveBeenCalledTimes(2);
    expect(result.feedback.map((f) => f.written)).toEqual([true, false, true]);
    expect(result.feedback[1].pointsCovered).toHaveLength(2);
    // The learner text goes in the user turn between markers, never into the system prompt.
    const call = groqConversation.mock.calls[0][0] as { system: string; turns: { content: string }[] };
    expect(call.system).not.toContain("Ausflug gemacht");
    expect(call.turns[0].content).toContain("<<<TEXT\nLiebe Maria, wir haben einen Ausflug gemacht.\nTEXT>>>");
  });

  it("asks for the explanations in the learner's language", async () => {
    groqConversation.mockResolvedValue(JSON.stringify(reply));
    await markWriting({ mock: "b1-1", lang: "ml", answers: [{ taskId: "b1-1-w1", text: "Hallo Maria" }] });
    const call = groqConversation.mock.calls[0][0] as { system: string };
    expect(call.system).toContain("simple Malayalam");
    expect(call.system).not.toContain("simple English");
    expect(call.system).not.toContain("FEEDBACK_LANGUAGE");
  });

  it("marks each mock against its own level", async () => {
    groqConversation.mockResolvedValue(JSON.stringify({ ...reply, pointsCovered: [true, true, true] }));
    await markWriting({ mock: "a1-1", answers: [{ taskId: "a1-1-w1", text: "Hallo Paul, komm am Samstag!" }] });
    await markWriting({ mock: "c1-1", answers: [{ taskId: "c1-1-w2", text: "Sehr geehrte Damen und Herren" }] });
    const [a1, c1] = groqConversation.mock.calls.map((c) => c[0] as { system: string; maxTokens: number });
    expect(a1.system).toContain("German A1 writing exams");
    expect(c1.system).toContain("German C1 writing exams");
    expect(c1.system).not.toContain("B1");
    expect(c1.maxTokens).toBeGreaterThan(a1.maxTokens);
    expect(writingMaxTokens("ml", 80)).toBeGreaterThan(writingMaxTokens("en", 80));
  });

  it("keeps English feedback by default", () => {
    expect(writingRequestSchema.parse({ mock: "b1-1", answers: [{ taskId: "b1-1-w1", text: "x" }] }).lang).toBe("en");
    expect(writingRequestSchema.safeParse({ mock: "b1-1", lang: "de", answers: [{ taskId: "b1-1-w1", text: "x" }] }).success).toBe(false);
    for (const lang of ["en", "ml", "tr", "bs", "hi"] as const) {
      expect(writingSystemPrompt(lang)).not.toContain("FEEDBACK_LANGUAGE");
    }
  });

  it("fails when the model gives no usable answer", async () => {
    groqConversation.mockResolvedValue(null);
    const result = await markWriting({ mock: "b1-1", answers: [{ taskId: "b1-1-w1", text: "Hallo Maria" }] });
    expect(result).toEqual({ ok: false, reason: "model-unavailable" });
  });

  it("rejects unknown mocks and tasks", async () => {
    expect(await markWriting({ mock: "nope", answers: [{ taskId: "b1-1-w1", text: "x" }] })).toEqual({ ok: false, reason: "unknown-mock" });
    expect(await markWriting({ mock: "b1-1", answers: [{ taskId: "other", text: "x" }] })).toEqual({ ok: false, reason: "unknown-task" });
  });
});
