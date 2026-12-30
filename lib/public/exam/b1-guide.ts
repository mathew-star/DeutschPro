// Facts for the B1 exam guide at /exam/b1. Official formats change: check the
// providers' own pages before editing, and keep "about" where timings vary.

export const B1_GUIDE_PATH = "/exam/b1";

export const GOETHE_B1_PRACTICE_URL = "https://www.goethe.de/de/spr/prf/ueb/pb1.html";
export const TELC_URL = "https://www.telc.net";

export type ExamFormat = {
  name: string;
  parts: { name: string; minutes: string }[];
  pass: string;
  note: string;
};

export const B1_FORMATS: ExamFormat[] = [
  {
    name: "Goethe-Zertifikat B1",
    parts: [
      { name: "Lesen (reading)", minutes: "65 min" },
      { name: "Hören (listening)", minutes: "about 40 min" },
      { name: "Schreiben (writing)", minutes: "60 min" },
      { name: "Sprechen (speaking, in pairs)", minutes: "about 15 min" },
    ],
    pass: "60 of 100 points in each module",
    note: "Modular: you can take and pass the four modules separately.",
  },
  {
    name: "telc Deutsch B1 (Zertifikat Deutsch)",
    parts: [
      { name: "Leseverstehen and Sprachbausteine (reading, grammar and vocabulary)", minutes: "90 min" },
      { name: "Hörverstehen (listening)", minutes: "about 30 min" },
      { name: "Schriftlicher Ausdruck (writing)", minutes: "30 min" },
      { name: "Mündliche Prüfung (speaking, in pairs)", minutes: "about 15 min" },
    ],
    pass: "135 of 225 points in the written exam and 45 of 75 in the oral exam",
    note: "Written and oral parts are scored separately; you need to pass both.",
  },
];

export const B1_FAQ: { q: string; a: string }[] = [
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
  {
    q: "Are the WortSchicht mock exams official?",
    a: "No. They are practice exams with our own texts and questions in the style of B1 exams such as Goethe and telc. The score is a guide to where you stand, not a certificate. For official sample papers, use the Goethe-Institut and telc websites.",
  },
  {
    q: "How should I use a B1 mock test?",
    a: "Take one mock under real conditions: timed, in one sitting and without a dictionary. Then look at the parts where you lost points, practise those, and take the second mock a week or two later to see your progress.",
  },
];
