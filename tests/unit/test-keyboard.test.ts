import { describe, expect, it } from "vitest";
import { testShortcut } from "@/lib/public/test-keyboard";

describe("test keyboard shortcuts", () => {
  it("leaves Enter and arrow keys to focused controls", () => {
    for (const key of ["Enter", "ArrowRight", "ArrowLeft", "1", " "]) {
      expect(testShortcut(key, true, false)).toBeNull();
    }
  });
  it("does not intercept browser shortcuts or IME input", () => {
    expect(testShortcut("ArrowLeft", false, true)).toBeNull();
    expect(testShortcut("1", false, true)).toBeNull();
  });
  it("supports answer and navigation shortcuts outside controls", () => {
    expect(testShortcut("4", false, false)).toEqual({ type: "select", option: 3 });
    expect(testShortcut("Enter", false, false)).toEqual({ type: "next" });
    expect(testShortcut("ArrowLeft", false, false)).toEqual({ type: "previous" });
    expect(testShortcut("5", false, false)).toBeNull();
  });
});
