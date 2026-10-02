import { describe, expect, it } from "vitest";
import {
  parseQuestionCsv,
  QUESTION_CSV_TEMPLATE,
} from "@/lib/admin/import/questions-csv";
import { dedupeKey } from "@/lib/admin/import/shared";
import { parseVocabCsv, VOCAB_CSV_TEMPLATE } from "@/lib/admin/import/vocab-csv";

const NURSE_ID = "11111111-1111-4111-8111-111111111111";
const professions = new Map([["nurse", NURSE_ID]]);
const none = new Set<string>();

const qHeader =
  "question_text,option_a,option_b,option_c,option_d,correct_option,cefr_level,skill_tag,profession,difficulty_score,is_active";

describe("parseQuestionCsv", () => {
  it("accepts the downloadable template as-is", () => {
    const r = parseQuestionCsv(QUESTION_CSV_TEMPLATE, professions, none);
    expect(r.ok && r.errors).toEqual([]);
    expect(r.ok && r.rows.map((x) => x.value.professionId)).toEqual([NURSE_ID, null]);
  });

  it("maps letters/indices, normalises case, applies defaults", () => {
    const csv = [
      "question_text,option_a,option_b,option_c,option_d,correct_option,cefr_level,skill_tag",
      "Was bedeutet die Spritze?,a,b,c,d,d,b1,Vocabulary",
    ].join("\n");
    const r = parseQuestionCsv(csv, professions, none);
    if (!r.ok) throw new Error(r.error);
    expect(r.rows[0]?.value).toMatchObject({
      correctOption: 3,
      cefrLevel: "B1",
      skillTag: "vocabulary",
      difficultyScore: 5,
      isActive: true,
      professionId: null,
      explanation: null,
    });
  });

  it("reports row-level errors with spreadsheet row numbers", () => {
    const csv = [
      qHeader,
      "Was bedeutet die Spritze?,a,b,c,d,E,B1,grammar,,5,true",
      "Short?,a,b,c,d,A,Z9,grammar,,11,maybe",
      "Was bedeutet der Hammer?,a,b,c,d,A,B1,grammar,welder,5,true",
    ].join("\n");
    const r = parseQuestionCsv(csv, professions, none);
    if (!r.ok) throw new Error(r.error);
    expect(r.rows).toHaveLength(0);
    expect(r.errors.map((e) => e.line)).toEqual([2, 3, 4]);
    expect(r.errors[0]?.message).toContain("correct_option");
    expect(r.errors[1]?.message).toMatch(/question_text.*cefr_level.*difficulty_score.*is_active/);
    expect(r.errors[2]?.message).toContain('unknown slug "welder"');
  });

  it("skips duplicates within the file and against existing rows, per scope", () => {
    const csv = [
      qHeader,
      "Wie heißt das auf Deutsch?,a,b,c,d,A,A1,grammar,,5,true",
      "wie  heißt das auf deutsch?,a,b,c,d,A,A1,grammar,,5,true",
      "Wie heißt das auf Deutsch?,a,b,c,d,A,A1,grammar,nurse,5,true",
      "Schon in der Datenbank vorhanden?,a,b,c,d,A,A1,grammar,,5,true",
    ].join("\n");
    const existing = new Set([dedupeKey(null, "Schon in der Datenbank vorhanden?")]);
    const r = parseQuestionCsv(csv, professions, existing);
    if (!r.ok) throw new Error(r.error);
    expect(r.rows).toHaveLength(2);
    expect(r.duplicateRows).toBe(2);
  });

  it("rejects missing or unknown columns before reading rows", () => {
    expect(parseQuestionCsv("question_text,option_a\nx,y", professions, none)).toMatchObject({
      ok: false,
      error: expect.stringContaining("Missing required column(s)"),
    });
    expect(parseQuestionCsv(`${qHeader},colour\n`, professions, none)).toMatchObject({
      ok: false,
      error: expect.stringContaining("Unknown column(s): colour"),
    });
  });

  it("enforces the row limit", () => {
    const row = "Frage Nummer x hier?,a,b,c,d,A,A1,grammar,,5,true";
    const csv = [qHeader, ...Array.from({ length: 1001 }, () => row)].join("\n");
    expect(parseQuestionCsv(csv, professions, none)).toMatchObject({
      ok: false,
      error: expect.stringContaining("Too many rows"),
    });
  });
});

describe("parseVocabCsv", () => {
  it("accepts the downloadable template as-is", () => {
    const r = parseVocabCsv(VOCAB_CSV_TEMPLATE, professions, none);
    expect(r.ok && r.errors).toEqual([]);
    expect(r.ok && r.rows).toHaveLength(2);
  });

  it("defaults the category, strips IPA slashes and validates URLs", () => {
    const csv = [
      "word_de,word_en,pronunciation_ipa,image_url,category_tag",
      "der Hammer,hammer,/ˈhamɐ/,,",
      "die Zange,pliers,,javascript:alert(1),tool",
      "das Messer,knife,,,weapon",
    ].join("\n");
    const r = parseVocabCsv(csv, professions, none);
    if (!r.ok) throw new Error(r.error);
    expect(r.rows[0]?.value).toMatchObject({
      categoryTag: "other",
      pronunciationIpa: "ˈhamɐ",
      imageUrl: null,
      professionId: null,
    });
    expect(r.errors.map((e) => e.line)).toEqual([3, 4]);
    expect(r.errors[0]?.message).toContain("image_url");
    expect(r.errors[1]?.message).toContain("category_tag");
  });

  it("dedupes German words case-insensitively within the same scope only", () => {
    const csv = [
      "word_de,word_en,profession",
      "die Spritze,syringe,nurse",
      "Die  Spritze,syringe,nurse",
      "die Spritze,syringe,general",
    ].join("\n");
    const r = parseVocabCsv(csv, professions, none);
    if (!r.ok) throw new Error(r.error);
    expect(r.rows).toHaveLength(2);
    expect(r.duplicateRows).toBe(1);
  });
});
