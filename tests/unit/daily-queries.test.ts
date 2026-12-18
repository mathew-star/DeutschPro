import { describe, expect, it, vi } from "vitest";

vi.mock("@/db", () => ({ db: {} }));

const { parseChoiceArray } = await import("@/db/queries/daily");

describe("parseChoiceArray", () => {
  it("accepts a parsed array", () => {
    expect(parseChoiceArray([2, null, 1])).toEqual([2, null, 1]);
  });

  it("accepts Postgres' text form", () => {
    expect(parseChoiceArray("{2,NULL,1,NULL,0}")).toEqual([2, null, 1, null, 0]);
    expect(parseChoiceArray("{}")).toEqual([]);
  });

  it("treats anything else as no answers", () => {
    expect(parseChoiceArray(null)).toEqual([]);
  });
});
