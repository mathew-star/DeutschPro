import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { describe, expect, it } from "vitest";

const workerSource = readFileSync(new URL("../../public/sw.js", import.meta.url), "utf8");
const context = {
  URL,
  self: { location: { origin: "https://wortschicht.example" }, addEventListener: () => undefined },
};
runInNewContext(`${workerSource}\nthis.parsePushPayload = parsePushPayload;`, context);

const candidate: unknown = Reflect.get(context, "parsePushPayload");
if (typeof candidate !== "function") throw new Error("parsePushPayload was not found in the service worker");
const parse = (json: unknown): unknown => candidate(json);

describe("service worker push payload", () => {
  it("renders FCM data messages", () => {
    const payload = { data: { title: "die Schicht", body: "the shift", url: "/today?src=push", tag: "daily-reminder" } };
    expect(parse(payload)).toEqual({ title: "die Schicht", body: "the shift", url: "/today?src=push", tag: "daily-reminder" });
  });

  it("falls back to a generic reminder for an empty or broken push", () => {
    expect(parse(null)).toMatchObject({ title: "WortSchicht", url: "/today?src=push" });
    expect(parse({ data: { title: 42 } })).toMatchObject({ title: "WortSchicht" });
  });

  it("never opens another site", () => {
    for (const url of ["https://evil.example/today", "//evil.example", "javascript:alert(1)", 7]) {
      expect(parse({ data: { title: "x", body: "y", url } })).toMatchObject({ url: "/today?src=push" });
    }
  });
});
