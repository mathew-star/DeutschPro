import { describe, expect, it } from "vitest";
import { isFocusedTaskPath, isMorePath, isPracticePath } from "@/components/site/nav-links";

describe("isFocusedTaskPath", () => {
  it("treats a running test session as a focused task", () => {
    expect(isFocusedTaskPath("/test/session/0b6f1c4e-7d1a-4a52-9a43-2f1d8b7e9c10")).toBe(true);
  });

  it("treats an exam section as a focused task", () => {
    expect(isFocusedTaskPath("/exam/b1-mock-1/reading")).toBe(true);
  });

  it("keeps the tab bar on overviews and results", () => {
    for (const path of ["/", "/test", "/test/general", "/test/result/abc", "/exam", "/exam/b1-mock-1", "/vocabulary/nurse-german"]) {
      expect(isFocusedTaskPath(path)).toBe(false);
    }
  });
});

describe("tab grouping", () => {
  it("lights the Practice tab for practice routes only", () => {
    expect(isPracticePath("/grammar/dativ")).toBe(true);
    expect(isPracticePath("/exam")).toBe(true);
    expect(isPracticePath("/test")).toBe(false);
  });

  it("lights the More tab for community and account routes", () => {
    expect(isMorePath("/blog/my-first-shift")).toBe(true);
    expect(isMorePath("/u/anna")).toBe(true);
    expect(isMorePath("/account")).toBe(true);
    expect(isMorePath("/upload")).toBe(false);
    expect(isMorePath("/today")).toBe(false);
  });
});
