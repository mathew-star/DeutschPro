import { beforeEach, describe, expect, it } from "vitest";
import { difficultyForLevel } from "@/lib/public/test-config";
import { useRunnerStore } from "@/lib/stores/test-runner-store";

describe("difficultyForLevel", () => {
  it("maps CEFR levels to the matching preset", () => {
    expect(difficultyForLevel("A1")).toBe("beginner");
    expect(difficultyForLevel("a2")).toBe("beginner");
    expect(difficultyForLevel("B1")).toBe("intermediate");
    expect(difficultyForLevel("B2")).toBe("intermediate");
    expect(difficultyForLevel("C2")).toBe("advanced");
  });
  it("ignores anything else", () => {
    for (const bad of [null, undefined, "", "B3", "mixed", "toString", "__proto__"]) {
      expect(difficultyForLevel(bad)).toBeNull();
    }
  });
});

describe("test runner store: clearing an answer", () => {
  beforeEach(() => useRunnerStore.getState().reset());

  it("sets the answer back to unanswered", () => {
    const { init, select, clear } = useRunnerStore.getState();
    init("00000000-0000-4000-8000-000000000001", ["q1", "q2"]);
    select("q1", 2);
    expect(useRunnerStore.getState().answers.q1).toBe(2);
    clear("q1");
    expect(useRunnerStore.getState().answers.q1).toBeNull();
    expect(useRunnerStore.getState().answers.q2).toBeNull();
  });
});
