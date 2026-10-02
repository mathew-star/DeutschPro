import { pgEnum } from "drizzle-orm/pg-core";

export const professionCategory = pgEnum("profession_category", [
  "healthcare",
  "trades",
  "engineering",
  "services",
  "other",
]);

export const cefrLevel = pgEnum("cefr_level", ["A1", "A2", "B1", "B2", "C1", "C2"]);

export const skillTag = pgEnum("skill_tag", [
  "grammar",
  "vocabulary",
  "reading",
  "comprehension",
]);

export const vocabCategoryTag = pgEnum("vocab_category_tag", [
  "tool",
  "action",
  "safety",
  "communication",
  "other",
]);

export const testType = pgEnum("test_type", ["general", "profession"]);

export const difficultyLevel = pgEnum("difficulty_level", [
  "beginner",
  "intermediate",
  "advanced",
]);

export const blogStatus = pgEnum("blog_status", [
  "pending",
  "approved",
  "rejected",
  "featured",
]);
