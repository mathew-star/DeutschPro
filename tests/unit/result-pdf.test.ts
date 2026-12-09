import { describe, expect, it } from "vitest";
import { PDFDocument } from "pdf-lib";
import {
  MAX_PDF_NAME_LENGTH,
  buildResultPdf,
  cleanPdfName,
  resultPdfFileName,
  shortenToFit,
  toPdfText,
} from "@/lib/public/result-pdf";
import type { SessionResultView } from "@/lib/public/test-types";

const view = {
  token: "abcdef12-3456-7890-abcd-ef1234567890",
  testType: "profession",
  professionSlug: "nurse",
  professionName: "Nurse",
  settings: {},
  questionCount: 10,
  isCompleted: true,
  createdAt: "2026-12-09T08:00:00.000Z",
  completedAt: "2026-12-09T08:10:00.000Z",
  result: {
    scorePercent: 80,
    correctCount: 8,
    totalCount: 10,
    cefrEstimate: "B1",
    levelBound: "exact",
    skillBreakdown: [
      { skill: "grammar", correct: 3, total: 4, percent: 75 },
      { skill: "vocabulary", correct: 5, total: 6, percent: 83 },
    ],
  },
  aiSummary: "Good work → keep practising the Dativ. Ünterricht „gut“ 👍 ".repeat(20),
  answers: [],
  questions: [],
} as unknown as SessionResultView;

describe("result PDF", () => {
  it("drops characters the built-in fonts can't draw and maps common ones", () => {
    expect(toPdfText("Ä ö ü ß „gut“ – €")).toBe("Ä ö ü ß „gut“ – €");
    expect(toPdfText("a → b 👍 ജെറിൻ")).toBe("a -> b  ");
  });

  it("cleans the learner's name", () => {
    expect(cleanPdfName(null)).toBe("");
    expect(cleanPdfName("   Anna   Joseph  ")).toBe("Anna Joseph");
    expect(cleanPdfName("x".repeat(100))).toHaveLength(MAX_PDF_NAME_LENGTH);
    expect(cleanPdfName("👍")).toBe("");
  });

  it("builds an ASCII file name", () => {
    expect(resultPdfFileName("B1", "")).toBe("WortSchicht-German-level-B1.pdf");
    expect(resultPdfFileName("A2", "Jürgen Weiß")).toBe("WortSchicht-Jurgen-Weiss-German-level-A2.pdf");
  });

  it("shortens a long note at a sentence and points online", () => {
    const fits = "First sentence is here. Second sentence is a bit longer than that. Third one is cut off in the mid";
    expect(shortenToFit(fits)).toBe("First sentence is here. Second sentence is a bit longer than that. (Full feedback online.)");
    expect(shortenToFit("one two three four five six seven eight nine ten eleven twelve")).toMatch(/ … \(Full feedback online\.\)$/);
  });

  it("produces a one-page PDF, with and without a name", async () => {
    for (const name of ["", "Anna Joseph"]) {
      const bytes = await buildResultPdf(view, { name, resultUrl: "https://www.wortschicht.com/test/result/abc" });
      expect(Buffer.from(bytes.slice(0, 5)).toString()).toBe("%PDF-");
      const doc = await PDFDocument.load(bytes);
      expect(doc.getPageCount()).toBe(1);
      expect(doc.getTitle()).toBe("WortSchicht German level result");
    }
  });
});
