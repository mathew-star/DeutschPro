import type { MetadataRoute } from "next";
import { getActiveProfessions, getGeneralVocabCount } from "@/lib/public/content";
import { getPublishedBlogSitemapEntries } from "@/lib/public/blog";
import { SITE_URL } from "@/lib/public/site-url";
import { PRACTICE_PROFESSIONS, practiceProfessionPath, practiceStoryPath } from "@/lib/public/reading";
import { MOCK_EXAMS, mockExamPath } from "@/lib/public/exam";
import { EXAM_GUIDES, examGuidePath } from "@/lib/public/exam/guides";
import { GRAMMAR_PATH, GRAMMAR_TOPICS, grammarTopicPath } from "@/lib/public/grammar";
import { DAILY_PATH } from "@/lib/public/daily";
import { BASICS_PATH } from "@/lib/public/basics";
import { CHALLENGES, CHALLENGE_PATH, challengePath } from "@/lib/public/challenge";
import { ABOUT_PATH } from "@/lib/public/about";
import { IMPRESSUM_PATH, PRIVACY_PATH } from "@/lib/public/legal";
import { ROADMAP_PATH } from "@/lib/public/roadmap";
import { grammarTopicAlternates, TRANSLATED_LANGS } from "@/lib/public/grammar-seo";
import { grammarTopicLangPath } from "@/lib/public/grammar-titles";
import { LANDING_ALTERNATES } from "@/lib/public/landing-seo";
import { SITE_LANGS } from "@/lib/public/site-langs";

// Rebuilt hourly so new professions and approved stories get listed.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [professions, generalVocabCount, blogEntries] = await Promise.all([
    getActiveProfessions(),
    getGeneralVocabCount(),
    getPublishedBlogSitemapEntries(),
  ]);

  const page = (
    path: string,
    priority: number,
    changeFrequency: "daily" | "weekly" | "monthly",
  ): MetadataRoute.Sitemap[number] => ({
    url: `${SITE_URL}${path}`,
    changeFrequency,
    priority,
  });

  // Only page 1 of each vocabulary list goes in the sitemap. Pages 2+ stay
  // indexable and are reached through page 1's pager, but listing all of them
  // (over 40% of the sitemap) spent Google's crawl on thin word lists.
  // Empty lists are noindex, so they're left out.
  const vocabPages = (basePath: string, total: number) => (total === 0 ? [] : [page(basePath, 0.8, "weekly")]);

  return [
    // The homepage and its translated versions, each listing the others for Google (hreflang).
    ...SITE_LANGS.map((l) => (l.value === "en" ? "/" : `/${l.value}`)).map((path) => ({
      ...page(path, path === "/" ? 1 : 0.9, "weekly"),
      alternates: { languages: LANDING_ALTERNATES },
    })),
    page("/test", 0.9, "weekly"),
    page("/test/general", 0.9, "weekly"),
    page("/vocabulary", 0.9, "weekly"),
    ...vocabPages("/vocabulary/general", generalVocabCount),
    page("/blog", 0.6, "daily"),
    page("/exam", 0.8, "weekly"),
    ...EXAM_GUIDES.map((g) => page(examGuidePath(g.slug), 0.8, "monthly")),
    ...MOCK_EXAMS.map((m) => page(mockExamPath(m.slug), 0.7, "monthly")),
    page(GRAMMAR_PATH, 0.8, "weekly"),
    page(DAILY_PATH, 0.7, "daily"),
    page(ROADMAP_PATH, 0.8, "monthly"),
    page(BASICS_PATH, 0.8, "monthly"),
    page(CHALLENGE_PATH, 0.7, "weekly"),
    page(ABOUT_PATH, 0.5, "monthly"),
    page(IMPRESSUM_PATH, 0.1, "monthly"),
    page(PRIVACY_PATH, 0.1, "monthly"),
    ...CHALLENGES.map((c) => page(challengePath(c.slug), 0.6, "monthly")),
    ...GRAMMAR_TOPICS.flatMap((t) => {
      const alternates = { languages: grammarTopicAlternates(t.slug) };
      return [
        { ...page(grammarTopicPath(t.slug), 0.7, "monthly"), alternates },
        ...TRANSLATED_LANGS.map((l) => ({ ...page(grammarTopicLangPath(t.slug, l), 0.6, "monthly"), alternates })),
      ];
    }),
    ...(["reading", "listening"] as const).flatMap((mode) => [
      page(`/${mode}`, 0.8, "weekly"),
      ...PRACTICE_PROFESSIONS[mode].flatMap((p) => [
        page(practiceProfessionPath(mode, p.slug), 0.7, "monthly"),
        ...p.stories.map((s) => page(practiceStoryPath(mode, p.slug, s.slug), 0.6, "monthly")),
      ]),
    ]),
    ...professions.flatMap((p) => [
      page(`/test/${p.slug}`, 0.8, "weekly"),
      ...vocabPages(`/vocabulary/${p.slug}`, p.vocabCount),
    ]),
    ...blogEntries.map(({ slug, lastModified }) => ({
      ...page(`/blog/${slug}`, 0.5, "monthly"),
      lastModified,
    })),
  ];
}
