import { MOCK_EXAMS, mockExamPath } from "@/lib/public/exam";
import { EXAM_GUIDES, examGuidePath } from "@/lib/public/exam/guides";
import { GRAMMAR_PATH, GRAMMAR_TOPICS, grammarTopicPath } from "@/lib/public/grammar";
import { SITE_URL } from "@/lib/public/site-url";

// A plain summary of the site for AI assistants and search agents (llmstxt.org).
export const dynamic = "force-static";

export function GET() {
  const url = (path: string) => `${SITE_URL}${path}`;
  const lines = [
    "# WortSchicht",
    "",
    "> Free German practice for people moving to Germany for work: nurses, carers, drivers, electricians, mechanics and Ausbildung learners. Mock exams from A1 to C1, job vocabulary, grammar lessons and daily practice. No sign-up needed to practise.",
    "",
    "WortSchicht's mock exams are practice exams with original texts in the style of Goethe and telc. They are not official exams. Reading, listening and grammar are marked instantly; an AI marks writing and speaking with corrections.",
    "",
    "## Mock exams",
    "",
    ...EXAM_GUIDES.map(
      (g) => `- [${g.title}](${url(examGuidePath(g.slug))}): our mocks plus the official format and pass marks`,
    ),
    `- [All mock exams](${url("/exam")}): A1 to C1 and a Pflege (nursing) B1·B2 mock`,
    ...MOCK_EXAMS.map((m) => `- [${m.title}](${url(mockExamPath(m.slug))}): ${m.level}`),
    "",
    "## Learn",
    "",
    `- [Level test](${url("/test")}): find your German level`,
    `- [Job vocabulary](${url("/vocabulary")}): German words and phrases by profession`,
    `- [Grammar](${url(GRAMMAR_PATH)}): ${GRAMMAR_TOPICS.length} topics from A1 to C1, also in Malayalam, Turkish, Bosnian and Hindi`,
    ...GRAMMAR_TOPICS.map((g) => `- [${g.title}](${url(grammarTopicPath(g.slug))})`),
    "",
    "## About",
    "",
    `- [About WortSchicht](${url("/about")})`,
    "- Contact: hellowortschicht@gmail.com",
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
