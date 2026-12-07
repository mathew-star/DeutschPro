import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { describe, expect, it } from "vitest";

const workerSource = readFileSync(new URL("../../public/sw.js", import.meta.url), "utf8");
const context = {
  URL,
  self: {
    location: { origin: "https://wortschicht.example" },
    addEventListener: () => undefined,
  },
};

runInNewContext(`${workerSource}\nthis.canCachePage = canCachePage; this.isStaticAsset = isStaticAsset;`, context);

const candidate: unknown = Reflect.get(context, "canCachePage");
if (typeof candidate !== "function") throw new Error("Service worker cache policy was not found");
const canCachePage = (url: URL): boolean => candidate(url) === true;
const assetCandidate: unknown = Reflect.get(context, "isStaticAsset");
if (typeof assetCandidate !== "function") throw new Error("Static asset cache policy was not found");
const isStaticAsset = (url: URL): boolean => assetCandidate(url) === true;
const page = (path: string) => new URL(path, "https://wortschicht.example");

describe("public offline page cache", () => {
  it("allows published public pages", () => {
    for (const path of ["/", "/test", "/test/general", "/vocabulary/nurse", "/blog/a-story"]) {
      expect(canCachePage(page(path))).toBe(true);
    }
  });

  it("excludes private, account, and session pages", () => {
    for (const path of [
      "/admin", "/account", "/login", "/signup", "/api/test/start",
      "/test/session/token", "/test/result/token", "/blog/write", "/blog/my-posts",
      "/blog/a-story?preview=1", "https://other.example/blog/a-story",
    ]) {
      expect(canCachePage(page(path))).toBe(false);
    }
  });

  it("only caches same-origin fingerprinted static assets", () => {
    expect(isStaticAsset(page("/_next/static/chunks/app.js"))).toBe(true);
    expect(isStaticAsset(page("/api/auth/session"))).toBe(false);
    expect(isStaticAsset(page("https://other.example/_next/static/chunks/app.js"))).toBe(false);
  });
});
