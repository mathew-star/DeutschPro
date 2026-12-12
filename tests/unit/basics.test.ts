import { describe, expect, it } from "vitest";
import { ALPHABET, BASICS_QUIZ, SPECIAL_LETTERS, germanNumber } from "@/lib/public/basics";

describe("germanNumber", () => {
  it.each([
    [0, "null"],
    [1, "eins"],
    [7, "sieben"],
    [11, "elf"],
    [12, "zwölf"],
    [16, "sechzehn"],
    [17, "siebzehn"],
    [20, "zwanzig"],
    [21, "einundzwanzig"],
    [30, "dreißig"],
    [47, "siebenundvierzig"],
    [60, "sechzig"],
    [70, "siebzig"],
    [99, "neunundneunzig"],
    [100, "hundert"],
    [101, "hunderteins"],
    [121, "hunderteinundzwanzig"],
    [212, "zweihundertzwölf"],
    [999, "neunhundertneunundneunzig"],
    [1000, "tausend"],
    [1001, "tausendeins"],
    [2026, "zweitausendsechsundzwanzig"],
    [21000, "einundzwanzigtausend"],
    [101000, "hunderteintausend"],
    [999999, "neunhundertneunundneunzigtausendneunhundertneunundneunzig"],
  ])("%i → %s", (n, word) => {
    expect(germanNumber(n)).toBe(word);
  });

  it("rejects numbers it can't write", () => {
    expect(() => germanNumber(-1)).toThrow();
    expect(() => germanNumber(1.5)).toThrow();
    expect(() => germanNumber(1_000_000)).toThrow();
  });
});

describe("alphabet", () => {
  it("has 26 letters plus Ä Ö Ü ß, each example starting with its letter", () => {
    expect(ALPHABET.map((a) => a.letter).join("")).toBe("ABCDEFGHIJKLMNOPQRSTUVWXYZ");
    expect(SPECIAL_LETTERS.map((a) => a.letter).join("")).toBe("ÄÖÜß");
    for (const a of [...ALPHABET, ...SPECIAL_LETTERS]) {
      if (a.letter === "X" || a.letter === "ß") expect(a.example.toLowerCase()).toContain(a.letter.toLowerCase());
      else expect(a.example.startsWith(a.letter)).toBe(true);
    }
  });
});

describe("quiz", () => {
  it("has a valid answer for every question", () => {
    for (const q of BASICS_QUIZ) expect(q.options[q.answer]).toBeDefined();
  });
});
