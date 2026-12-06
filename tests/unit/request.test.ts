import { describe, expect, it } from "vitest";
import { readJsonBody } from "@/lib/security/request";

describe("readJsonBody", () => {
  it("stops reading when a streamed body exceeds the byte limit", async () => {
    let reads = 0;
    const body = new ReadableStream<Uint8Array>({
      pull(controller) {
        reads++;
        controller.enqueue(new TextEncoder().encode("12345"));
      },
    });
    const init: RequestInit & { duplex: "half" } = { method: "POST", body, duplex: "half" };
    const result = await readJsonBody(new Request("https://example.test", init), 8);
    expect(result).toEqual({ ok: false, status: 413 });
    expect(reads).toBeLessThan(4);
  });

  it("parses a valid JSON body", async () => {
    const result = await readJsonBody(new Request("https://example.test", { method: "POST", body: '{"word":"Nadel"}' }), 30);
    expect(result).toEqual({ ok: true, data: { word: "Nadel" } });
  });
});
