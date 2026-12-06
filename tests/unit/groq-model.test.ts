import { describe, expect, it } from "vitest";
import { DEFAULT_MODEL, modelParams, resolveModel } from "@/lib/ai/groq";

describe("resolveModel", () => {
  it("uses the default when GROQ_MODEL is unset or blank", () => {
    expect(resolveModel(undefined)).toBe(DEFAULT_MODEL);
    expect(resolveModel("  ")).toBe(DEFAULT_MODEL);
  });

  it("ignores models Groq has shut down", () => {
    expect(resolveModel("llama-3.3-70b-versatile")).toBe(DEFAULT_MODEL);
    expect(resolveModel(" llama-3.1-8b-instant ")).toBe(DEFAULT_MODEL);
  });

  it("keeps any other configured model", () => {
    expect(resolveModel("qwen/qwen3.6-27b")).toBe("qwen/qwen3.6-27b");
  });

  it("does not default to a retired model", () => {
    expect(DEFAULT_MODEL).not.toBe("llama-3.3-70b-versatile");
  });
});

describe("modelParams", () => {
  it("adds a thinking budget and hides reasoning for gpt-oss", () => {
    const p = modelParams("openai/gpt-oss-120b", 450);
    expect(p.max_tokens).toBeGreaterThan(450);
    expect(p).toMatchObject({ reasoning_effort: "low", include_reasoning: false });
  });

  it("turns thinking off for Qwen 3", () => {
    expect(modelParams("qwen/qwen3.6-27b", 300)).toMatchObject({ reasoning_effort: "none" });
  });

  it("passes plain models through unchanged", () => {
    expect(modelParams("some-chat-model", 280)).toEqual({ max_tokens: 280 });
  });
});
