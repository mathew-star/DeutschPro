import { describe, expect, it } from "vitest";
import { HOME_TEXT, homeText, type HomeKey } from "@/components/landing/home-text";
import { navDescription, navLabel } from "@/components/landing/nav-text";
import { PRACTICE_NAV, PRIMARY_NAV } from "@/components/site/nav-links";

const LANGS = ["ml", "tr", "bs", "hi"] as const;
const keys = Object.keys(HOME_TEXT) as HomeKey[];

describe("homepage, tour and menu text", () => {
  it("has every string in Malayalam, Turkish and Bosnian", () => {
    for (const key of keys) {
      const entry = HOME_TEXT[key] as Record<string, string>;
      for (const lang of LANGS) expect(entry[lang], `${key} ${lang}`).toBeTruthy();
    }
  });

  it("writes Malayalam strings in Malayalam script", () => {
    // A few entries are names or German that stay as they are in every language.
    const sameEverywhere = new Set<HomeKey>(["nav.blog", "nav.signin", "nav.signout"]);
    for (const key of keys) {
      if (sameEverywhere.has(key) || key.startsWith("card.explain")) continue;
      const ml = (HOME_TEXT[key] as Record<string, string>).ml;
      if (/^[\d\s{}n%A-C–—/.:-]*$/.test(HOME_TEXT[key].en)) continue;
      if (/^[A-Z][\w-]* [A-Z]\d/.test(ml)) continue;
      expect(ml, key).toMatch(/[\u0D00-\u0D7F]|^Richtig|^Say-it|^Sign/);
    }
  });

  it("keeps the placeholders of the English text", () => {
    // practice.lead fills {n} with English trade names, so the translations leave it out on purpose.
    for (const key of keys.filter((k) => k !== "practice.lead")) {
      const en = HOME_TEXT[key].en;
      for (const ph of en.match(/\{[^}]+\}/g) ?? []) {
        for (const lang of LANGS)
          expect((HOME_TEXT[key] as Record<string, string>)[lang], `${key} ${lang}`).toContain(ph);
      }
    }
  });

  it("translates every menu item and description", () => {
    for (const item of [...PRIMARY_NAV, ...PRACTICE_NAV]) {
      expect(navLabel(item, "en")).toBe(item.label);
      for (const lang of LANGS) expect(navLabel(item, lang)).toBeTruthy();
    }
    for (const item of PRACTICE_NAV) {
      expect(navDescription(item, "en")).toBe(item.description);
      expect(navDescription(item, "tr")).not.toBe(item.description);
    }
  });

  it("fills in numbers", () => {
    expect(homeText("tour.score", "tr", 76)).toBe("Puan %76");
    expect(homeText("card.full", "tr", "Hemşire")).toBe("Hemşire testinin tamamını çöz");
  });
});

describe("profession names", () => {
  it("translates every profession on the site into all three languages", async () => {
    const { PROFESSION_NAMES, professionName } = await import("@/lib/public/profession-names");
    const slugs = [
      "automotive-technician",
      "bakery",
      "booking-appointments",
      "chef",
      "civil-engineer",
      "doctor",
      "driving-test",
      "educator",
      "electrician",
      "fashion-textile",
      "hvac-technician",
      "nurse",
      "pharmacist",
      "physiotherapist",
      "plumber",
      "police",
      "professional-truck-driver",
      "renting-a-flat",
      "sales-assistant",
      "shopping",
      "software-developer",
      "waiter",
    ];
    for (const slug of slugs)
      for (const lang of LANGS) expect(PROFESSION_NAMES[slug]?.[lang], `${slug} ${lang}`).toBeTruthy();
    expect(professionName("nurse", "Nurse", "tr")).toBe("Hemşire");
    expect(professionName("nurse", "Nurse", "en")).toBe("Nurse");
    expect(professionName("new-job", "New job", "bs")).toBe("New job");
  });

  it("marks topics that are not jobs", async () => {
    const { isTopic } = await import("@/lib/public/profession-names");
    expect(isTopic("renting-a-flat")).toBe(true);
    expect(isTopic("driving-test")).toBe(true);
    expect(isTopic("bakery")).toBe(true);
    expect(isTopic("shopping")).toBe(true);
    expect(isTopic("police")).toBe(true);
    expect(isTopic("booking-appointments")).toBe(true);
    expect(isTopic("waiter")).toBe(false);
    expect(isTopic("nurse")).toBe(false);
  });
});
