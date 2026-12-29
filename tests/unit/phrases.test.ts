import { describe, expect, it } from "vitest";
import { PHRASES, anyPhrase, phrase, type Phrase } from "@/lib/public/phrases";
import { FOOTER_COLUMNS } from "@/components/site/site-footer";

const LANGS = ["ml", "tr", "bs", "hi"] as const;
const keys = Object.keys(PHRASES) as Phrase[];
const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

describe("site phrasebook", () => {
  it("has every phrase in Malayalam, Turkish and Bosnian, with the same placeholders", () => {
    for (const en of keys) {
      for (const lang of LANGS) {
        const text = PHRASES[en][lang];
        expect(text.trim(), `${en} ${lang}`).not.toBe("");
        expect(placeholders(text), `${en} ${lang}`).toEqual(placeholders(en));
      }
    }
  });

  it("writes Malayalam in Malayalam script", () => {
    for (const en of keys) {
      if (!/[a-z]{3}/.test(en.replace(/\{\w+\}/g, "")) || PHRASES[en].ml === en) continue;
      expect(PHRASES[en].ml, en).toMatch(/[\u0D00-\u0D7F]/);
    }
  });

  it("fills values and keeps English as the key", () => {
    expect(phrase("{n} stories", "en", { n: 5 })).toBe("5 stories");
    expect(phrase("{n} stories", "tr", { n: 5 })).toBe("5 hikâye");
    expect(phrase("Take the {name} test", "bs", { name: "Kuhar" })).toBe("Uradite test: Kuhar");
  });

  it("translates every footer heading and link, and leaves unknown text in English", () => {
    for (const col of FOOTER_COLUMNS) {
      expect(anyPhrase(col.heading, "ml"), col.heading).not.toBe(col.heading);
      for (const link of col.links) expect(anyPhrase(link.label, "tr"), link.label).not.toBe(link.label);
    }
    expect(anyPhrase("Not in the phrasebook", "ml")).toBe("Not in the phrasebook");
  });
});
