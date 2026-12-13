import { describe, expect, it } from "vitest";
import { FOUNDERS, OFFERS } from "@/lib/public/about";
import { FOOTER_COLUMNS } from "@/components/site/site-footer";

describe("about page data", () => {
  it("lists both founders with matching initials", () => {
    expect(FOUNDERS.map((f) => f.name)).toEqual(["Jerin Joseph Sebastian", "Mathew Joseph"]);
    for (const f of FOUNDERS) {
      const parts = f.name.split(" ");
      expect(f.initials).toBe(`${parts[0][0]}${parts[parts.length - 1][0]}`);
    }
  });

  it("links only to internal pages, without duplicates", () => {
    const hrefs = OFFERS.map((o) => o.href);
    expect(new Set(hrefs).size).toBe(hrefs.length);
    for (const h of hrefs) expect(h.startsWith("/")).toBe(true);
  });

  it("is linked from the footer", () => {
    const links = FOOTER_COLUMNS.flatMap((c) => c.links.map((l) => l.href));
    expect(links).toContain("/about");
  });
});
