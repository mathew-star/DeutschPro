// Exam guide pages (/exam/a2, /exam/b1, /exam/b2, /exam/pflege): our mocks for a level plus the
// official exam formats and pass marks. Official formats change: check the providers' own pages
// before editing, and keep "about" where timings vary.

import { MOCK_EXAMS, type MockExam } from "@/lib/public/exam";

export const TELC_URL = "https://www.telc.net";
const goethePractice = (level: string) => `https://www.goethe.de/de/spr/prf/ueb/p${level}.html`;

export type ExamFormat = {
  name: string;
  parts: { name: string; minutes: string }[];
  pass: string;
  note: string;
};

export type ExamGuide = {
  slug: "a2" | "b1" | "b2" | "pflege";
  /** Search result title and description. */
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  /** Opening sentence; `{n}` is the number of mocks. */
  intro: string;
  mocks: (all: readonly MockExam[]) => MockExam[];
  formatsTitle: string;
  formatsIntro: string;
  formats: ExamFormat[];
  /** How our mocks relate to the official formats. */
  mocksNote: string;
  officialLinks: { label: string; href: string }[];
  faq: { q: string; a: string }[];
};

export const examGuidePath = (slug: ExamGuide["slug"]) => `/exam/${slug}`;

const NOT_OFFICIAL_FAQ = (level: string) => ({
  q: "Are the WortSchicht mock exams official?",
  a: `No. They are practice exams with our own texts and questions in the style of ${level} exams. The score is a guide to where you stand, not a certificate. For official sample papers, use the exam providers' websites.`,
});

const HOW_TO_USE_FAQ = {
  q: "How should I use a mock test?",
  a: "Take one mock under real conditions: timed, in one sitting and without a dictionary. Then look at the parts where you lost points, practise those, and take the next mock a week or two later to see your progress.",
};

const GOETHE_B1: ExamFormat = {
  name: "Goethe-Zertifikat B1",
  parts: [
    { name: "Lesen (reading)", minutes: "65 min" },
    { name: "Hören (listening)", minutes: "about 40 min" },
    { name: "Schreiben (writing)", minutes: "60 min" },
    { name: "Sprechen (speaking, in pairs)", minutes: "about 15 min" },
  ],
  pass: "60 of 100 points in each module",
  note: "Modular: you can take and pass the four modules separately.",
};

const TELC_B1: ExamFormat = {
  name: "telc Deutsch B1 (Zertifikat Deutsch)",
  parts: [
    { name: "Leseverstehen and Sprachbausteine (reading, grammar and vocabulary)", minutes: "90 min" },
    { name: "Hörverstehen (listening)", minutes: "about 30 min" },
    { name: "Schriftlicher Ausdruck (writing)", minutes: "30 min" },
    { name: "Mündliche Prüfung (speaking, in pairs)", minutes: "about 15 min" },
  ],
  pass: "135 of 225 points in the written exam and 45 of 75 in the oral exam",
  note: "Written and oral parts are scored separately; you need to pass both.",
};

export const EXAM_GUIDES: ExamGuide[] = [
  {
    slug: "a2",
    metaTitle: "Free German A2 mock test online: Goethe A2 format, AI feedback",
    metaDescription:
      "Free full German A2 mock exams: reading, listening, writing and speaking, with instant marking and AI feedback on writing and speaking. No sign-up. Plus the Goethe-Zertifikat A2 format and pass marks.",
    eyebrow: "German A2 · free mock test",
    title: "Free German A2 mock test online",
    intro:
      "WortSchicht has {n} free, full German A2 mock exams in the style of the Goethe-Zertifikat A2: reading, listening, writing and speaking. Reading and listening are marked straight away; an AI marks your writing and speaking with corrections. No sign-up.",
    mocks: (all) => all.filter((m) => m.level === "A2"),
    formatsTitle: "Goethe-Zertifikat A2: format and pass marks",
    formatsIntro:
      "The Goethe-Zertifikat A2 is a common A2 exam. Check the provider's website for the current rules before you book.",
    formats: [
      {
        name: "Goethe-Zertifikat A2",
        parts: [
          { name: "Lesen (reading)", minutes: "30 min" },
          { name: "Hören (listening)", minutes: "about 30 min" },
          { name: "Schreiben (writing)", minutes: "30 min" },
          { name: "Sprechen (speaking, in pairs)", minutes: "about 15 min" },
        ],
        pass: "60 of 100 points in total, with at least 45 of 75 in the written part and 15 of 25 in speaking",
        note: "Not modular: you take all four parts on the same day.",
      },
    ],
    mocksNote: "Our A2 mocks follow the same four parts and timings, so you can practise the real rhythm of the exam.",
    officialLinks: [{ label: "Goethe-Institut A2 practice materials", href: goethePractice("a2") }],
    faq: [
      {
        q: "Is there a free German A2 mock test online?",
        a: "Yes. WortSchicht has full German A2 mock exams online for free, with no sign-up: reading, listening, writing and speaking. Reading and listening are marked straight away, and an AI marks your writing and speaking with corrections.",
      },
      {
        q: "What is the pass mark for Goethe A2?",
        a: "You need 60 of 100 points in total, and at least 45 of the 75 written points (reading, listening and writing together) and 15 of the 25 speaking points. Check the Goethe-Institut website for the current rules.",
      },
      {
        q: "How long is the Goethe A2 exam?",
        a: "The written part (reading, listening and writing) takes about 90 minutes, and speaking about 15 minutes in pairs.",
      },
      NOT_OFFICIAL_FAQ("A2"),
      HOW_TO_USE_FAQ,
    ],
  },
  {
    slug: "b1",
    metaTitle: "Free German B1 mock test online: Goethe & telc format, AI feedback",
    metaDescription:
      "Two free full German B1 mock exams: reading, listening, Sprachbausteine, writing and speaking, with instant marking and AI feedback on writing and speaking. No sign-up. Plus Goethe vs telc B1 format and pass marks.",
    eyebrow: "German B1 · free mock test",
    title: "Free German B1 mock test online",
    intro:
      "WortSchicht has {n} free, full German B1 mock exams in the style of Goethe and telc: reading, listening, Sprachbausteine, writing and speaking. Reading, listening and grammar are marked straight away; an AI marks your writing and speaking with corrections. No sign-up.",
    mocks: (all) => all.filter((m) => m.level === "B1"),
    formatsTitle: "Goethe B1 vs telc B1: format and pass marks",
    formatsIntro:
      "Both exams test the same B1 level, but they are built differently. Pick the format of the exam you will take, and check the provider's website for the current rules before you book.",
    formats: [GOETHE_B1, TELC_B1],
    mocksNote:
      "Our B1 mocks follow the telc layout, with a Sprachbausteine part, and also prepare you for Goethe: the reading, listening, writing and speaking tasks are the same kinds of tasks.",
    officialLinks: [
      { label: "Goethe-Institut B1 practice materials", href: goethePractice("b1") },
      { label: "telc", href: TELC_URL },
    ],
    faq: [
      {
        q: "Is there a free German B1 mock test online?",
        a: "Yes. WortSchicht has two full German B1 mock exams online for free, with no sign-up: reading, listening, grammar (Sprachbausteine), writing and speaking. Reading, listening and grammar are marked straight away, and an AI marks your writing and speaking with corrections.",
      },
      {
        q: "What is the pass mark for German B1?",
        a: "For the Goethe-Zertifikat B1 you need 60 of 100 points in each module. For telc Deutsch B1 you need 135 of 225 points in the written exam and 45 of 75 in the oral exam. Check the provider's website for the current rules.",
      },
      {
        q: "What is the difference between Goethe B1 and telc B1?",
        a: "Goethe B1 is modular: reading, listening, writing and speaking are four separate modules you can pass one by one. telc B1 has a written exam (reading, Sprachbausteine, listening and writing) and an oral exam, scored separately. telc includes a grammar and vocabulary part (Sprachbausteine); Goethe does not.",
      },
      NOT_OFFICIAL_FAQ("B1 exams such as Goethe and telc"),
      HOW_TO_USE_FAQ,
    ],
  },
  {
    slug: "b2",
    metaTitle: "Free German B2 mock test online: Goethe & telc format, AI feedback",
    metaDescription:
      "Free full German B2 mock exams: reading, listening, Sprachbausteine, writing and speaking, with instant marking and AI feedback on writing and speaking. No sign-up. Plus Goethe vs telc B2 format and pass marks.",
    eyebrow: "German B2 · free mock test",
    title: "Free German B2 mock test online",
    intro:
      "WortSchicht has {n} free, full German B2 mock exams in the style of Goethe and telc: reading, listening, Sprachbausteine, writing and speaking. Reading, listening and grammar are marked straight away; an AI marks your writing and speaking with corrections. No sign-up.",
    mocks: (all) => all.filter((m) => m.level === "B2" && !m.slug.startsWith("pflege")),
    formatsTitle: "Goethe B2 vs telc B2: format and pass marks",
    formatsIntro:
      "B2 is the level many employers, universities and recognition offices ask for. Pick the format of the exam you will take, and check the provider's website for the current rules before you book.",
    formats: [
      {
        name: "Goethe-Zertifikat B2",
        parts: [
          { name: "Lesen (reading)", minutes: "65 min" },
          { name: "Hören (listening)", minutes: "about 40 min" },
          { name: "Schreiben (writing)", minutes: "75 min" },
          { name: "Sprechen (speaking, in pairs)", minutes: "about 15 min" },
        ],
        pass: "60 of 100 points in each module",
        note: "Modular: you can take and pass the four modules separately.",
      },
      {
        name: "telc Deutsch B2",
        parts: [
          { name: "Leseverstehen and Sprachbausteine (reading, grammar and vocabulary)", minutes: "90 min" },
          { name: "Hörverstehen (listening)", minutes: "about 20 min" },
          { name: "Schriftlicher Ausdruck (writing)", minutes: "30 min" },
          { name: "Mündliche Prüfung (speaking, in pairs)", minutes: "about 15 min" },
        ],
        pass: "135 of 225 points in the written exam and 45 of 75 in the oral exam",
        note: "Written and oral parts are scored separately; you need to pass both.",
      },
    ],
    mocksNote:
      "Our B2 mocks use the Goethe timings for reading, listening and writing and add a telc-style Sprachbausteine part, so they prepare you for both.",
    officialLinks: [
      { label: "Goethe-Institut B2 practice materials", href: goethePractice("b2") },
      { label: "telc", href: TELC_URL },
    ],
    faq: [
      {
        q: "Is there a free German B2 mock test online?",
        a: "Yes. WortSchicht has full German B2 mock exams online for free, with no sign-up: reading, listening, grammar (Sprachbausteine), writing and speaking. Reading, listening and grammar are marked straight away, and an AI marks your writing and speaking with corrections.",
      },
      {
        q: "What is the pass mark for German B2?",
        a: "For the Goethe-Zertifikat B2 you need 60 of 100 points in each module. For telc Deutsch B2 you need 135 of 225 points in the written exam and 45 of 75 in the oral exam. Check the provider's website for the current rules.",
      },
      {
        q: "What is the difference between Goethe B2 and telc B2?",
        a: "Goethe B2 is modular, with longer reading and writing parts. telc B2 has one written exam (reading, Sprachbausteine, listening and writing) and an oral exam, scored separately, and includes a grammar and vocabulary part.",
      },
      NOT_OFFICIAL_FAQ("B2 exams such as Goethe and telc"),
      HOW_TO_USE_FAQ,
    ],
  },
  {
    slug: "pflege",
    metaTitle: "Free telc Pflege B1·B2 mock test online: German for nurses, AI feedback",
    metaDescription:
      "Free German mock exam for nurses in the style of telc Deutsch B1·B2 Pflege: care plans, handovers, ward notices, an admission report and speaking tasks, with AI feedback. No sign-up. Plus the exam format.",
    eyebrow: "German for nurses · Pflege B1·B2",
    title: "Free Pflege B1·B2 mock test for nurses",
    intro:
      "WortSchicht has {n} free, full German mock exam for nurses in the style of telc Deutsch B1·B2 Pflege: reading, listening, Sprachbausteine, writing and speaking, all set on the ward. Reading, listening and grammar are marked straight away; an AI marks your admission report and your speaking with corrections. No sign-up.",
    mocks: (all) => all.filter((m) => m.slug.startsWith("pflege")),
    formatsTitle: "telc Deutsch B1·B2 Pflege: format",
    formatsIntro:
      "telc Deutsch B1·B2 Pflege is a German exam for nurses and carers. Many recognition offices in Germany ask nurses for B2; check what your state's office (Anerkennungsstelle) asks for, and the provider's website for the current rules, before you book.",
    formats: [
      {
        name: "telc Deutsch B1·B2 Pflege",
        parts: [
          { name: "Hören (listening)", minutes: "about 25 min" },
          { name: "Lesen and Sprachbausteine (reading, grammar and vocabulary)", minutes: "60 min" },
          { name: "Schreiben (writing)", minutes: "30 min" },
          { name: "Mündliche Prüfung (speaking, in pairs, after 20 min preparation)", minutes: "about 16 min" },
        ],
        pass: "depending on your score, you get a B2 or a B1 certificate",
        note: "One exam, two possible levels. Check telc for the current score bands.",
      },
    ],
    mocksNote:
      "Our Pflege mock follows the same parts: 40 minutes of reading and 20 of Sprachbausteine make the 60-minute block, then 25 minutes of listening, 30 of writing and three speaking tasks.",
    officialLinks: [{ label: "telc", href: TELC_URL }],
    faq: [
      {
        q: "Is there a free telc Pflege B1·B2 mock test online?",
        a: "Yes. WortSchicht has a full mock exam for nurses in the style of telc Deutsch B1·B2 Pflege, online for free with no sign-up: emails, a care plan, ward notices, voicemails, a handover report, an admission report and speaking tasks. An AI marks your writing and speaking with corrections.",
      },
      {
        q: "What level do nurses need for recognition in Germany?",
        a: "Many recognition offices ask for B2, often with a nursing-specific exam such as telc Deutsch B1·B2 Pflege. Rules differ between states, so check with the recognition office (Anerkennungsstelle) in your state.",
      },
      {
        q: "How is telc Pflege B1·B2 different from telc B2?",
        a: "The texts and tasks are about work in care: patients, colleagues, handovers and documentation. The writing task is usually a report, for example an admission report. Depending on your score, you get a B2 or a B1 certificate.",
      },
      NOT_OFFICIAL_FAQ("telc Deutsch B1·B2 Pflege"),
      HOW_TO_USE_FAQ,
    ],
  },
];

export function examGuide(slug: ExamGuide["slug"]): ExamGuide {
  const guide = EXAM_GUIDES.find((g) => g.slug === slug);
  if (!guide) throw new Error(`No exam guide ${slug}`);
  return guide;
}

export const guideMocks = (guide: ExamGuide) => guide.mocks(MOCK_EXAMS);
