import { describe, expect, it } from "vitest";
import { parseCsv, toCsv } from "@/lib/csv/parse";

describe("parseCsv", () => {
  it("handles quotes, escaped quotes, embedded commas/newlines, CRLF and BOM", () => {
    const input = '﻿a,b,c\r\n"x, y","he said ""hi""","line1\nline2"\r\n\r\nplain,,end\n';
    const result = parseCsv(input);
    expect(result).toEqual({
      ok: true,
      rows: [
        ["a", "b", "c"],
        ["x, y", 'he said "hi"', "line1\nline2"],
        ["plain", "", "end"],
      ],
    });
  });

  it("keeps the last row without a trailing newline", () => {
    expect(parseCsv("a,b\n1,2")).toEqual({ ok: true, rows: [["a", "b"], ["1", "2"]] });
  });

  it("rejects an unterminated quoted field", () => {
    expect(parseCsv('a\n"oops').ok).toBe(false);
  });

  it("round-trips through toCsv", () => {
    const rows = [["die Spritze", 'say "bitte"', "a,b"], ["x", "", "line\nbreak"]];
    const parsed = parseCsv(toCsv(rows));
    expect(parsed).toEqual({ ok: true, rows });
  });
});
