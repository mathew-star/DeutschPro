import { describe, expect, it } from "vitest";
import { allPageHrefs, pageCountFor, pageHref, pageItems, parsePageParam } from "@/lib/public/pagination";

const render = (items: ReturnType<typeof pageItems>) =>
  items.map((i) => (i.type === "gap" ? "…" : String(i.page))).join(" ");

describe("pagination", () => {
  it("counts pages, with at least one for empty lists", () => {
    expect(pageCountFor(0, 50)).toBe(1);
    expect(pageCountFor(50, 50)).toBe(1);
    expect(pageCountFor(4996, 50)).toBe(100);
  });

  it("accepts only canonical page numbers", () => {
    expect(parsePageParam("2")).toBe(2);
    expect(parsePageParam("140")).toBe(140);
    for (const bad of ["0", "02", "-1", "+2", "2.0", "1e3", "abc", "", "9999999"]) {
      expect(parsePageParam(bad)).toBeNull();
    }
  });

  it("keeps page 1 on the base URL", () => {
    expect(pageHref("/vocabulary/nurse", 1)).toBe("/vocabulary/nurse");
    expect(pageHref("/vocabulary/nurse", 7)).toBe("/vocabulary/nurse/page/7");
  });

  it("collapses long ranges and never leaves a one-page gap", () => {
    expect(render(pageItems(1, 100))).toBe("1 2 … 100");
    expect(render(pageItems(50, 100))).toBe("1 … 49 50 51 … 100");
    expect(render(pageItems(3, 100))).toBe("1 2 3 4 … 100");
    expect(render(pageItems(100, 100))).toBe("1 … 99 100");
    expect(render(pageItems(2, 4))).toBe("1 2 3 4");
    expect(render(pageItems(1, 1))).toBe("1");
  });
});

describe("allPageHrefs", () => {
  it("lists the base URL alone for an empty or single-page list", () => {
    expect(allPageHrefs("/vocabulary/general", 0, 50)).toEqual(["/vocabulary/general"]);
    expect(allPageHrefs("/vocabulary/general", 50, 50)).toEqual(["/vocabulary/general"]);
  });

  it("lists every later page under /page/n", () => {
    expect(allPageHrefs("/vocabulary/nurse-german", 101, 50)).toEqual([
      "/vocabulary/nurse-german",
      "/vocabulary/nurse-german/page/2",
      "/vocabulary/nurse-german/page/3",
    ]);
  });
});
