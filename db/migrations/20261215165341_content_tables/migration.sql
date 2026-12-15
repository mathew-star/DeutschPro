CREATE TYPE "content_status" AS ENUM('draft', 'published', 'archived');--> statement-breakpoint
CREATE TYPE "exam_section_id" AS ENUM('lesen', 'hoeren', 'sprachbausteine', 'schreiben');--> statement-breakpoint
CREATE TYPE "roadmap_item_kind" AS ENUM('grammar', 'vocabulary');--> statement-breakpoint
CREATE TYPE "story_kind" AS ENUM('reading', 'listening');--> statement-breakpoint
CREATE TABLE "exam_parts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"exam_section_id" uuid NOT NULL,
	"title" text NOT NULL,
	"instructions" text NOT NULL,
	"groups_json" jsonb NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "exam_sections" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"mock_exam_id" uuid NOT NULL,
	"section" "exam_section_id" NOT NULL,
	"title" text NOT NULL,
	"title_de" text NOT NULL,
	"minutes" smallint NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"writing_tasks_json" jsonb,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "exercises" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"lesson_id" uuid,
	"story_id" uuid,
	"exam_part_id" uuid,
	"group_index" smallint,
	"prompt" text NOT NULL,
	"options_json" jsonb NOT NULL,
	"correct_index" smallint NOT NULL,
	"explanation" text,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "exercises_one_owner" CHECK (num_nonnulls("lesson_id", "story_id", "exam_part_id") = 1),
	CONSTRAINT "exercises_correct_index_check" CHECK ("correct_index" BETWEEN 0 AND 5),
	CONSTRAINT "exercises_group_only_for_exams" CHECK ("group_index" IS NULL OR "exam_part_id" IS NOT NULL)
);
--> statement-breakpoint
CREATE TABLE "lessons" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"slug" text NOT NULL UNIQUE,
	"level" "cefr_level" NOT NULL,
	"title" text NOT NULL,
	"question" text NOT NULL,
	"summary" text NOT NULL,
	"body_json" jsonb NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"status" "content_status" DEFAULT 'draft'::"content_status" NOT NULL,
	"published_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "mock_exams" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"slug" text NOT NULL UNIQUE,
	"level" "cefr_level" NOT NULL,
	"title" text NOT NULL,
	"description" text NOT NULL,
	"pass_percent" smallint DEFAULT 60 NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"status" "content_status" DEFAULT 'draft'::"content_status" NOT NULL,
	"published_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "mock_exams_pass_percent_check" CHECK ("pass_percent" BETWEEN 1 AND 100)
);
--> statement-breakpoint
CREATE TABLE "roadmap_items" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"key" text NOT NULL UNIQUE,
	"level" "cefr_level" NOT NULL,
	"kind" "roadmap_item_kind" NOT NULL,
	"title" text NOT NULL,
	"lesson_id" uuid,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "roadmap_levels" (
	"level" "cefr_level" PRIMARY KEY,
	"name" text NOT NULL,
	"tagline" text NOT NULL,
	"color" text NOT NULL,
	"hours_min" smallint NOT NULL,
	"hours_max" smallint NOT NULL,
	"can_do_json" jsonb NOT NULL,
	"exams_json" jsonb NOT NULL,
	"tools_json" jsonb NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "roadmap_levels_hours_check" CHECK ("hours_min" <= "hours_max")
);
--> statement-breakpoint
CREATE TABLE "say_it_challenges" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"slug" text NOT NULL UNIQUE,
	"word" text NOT NULL,
	"translation" text NOT NULL,
	"trade" text NOT NULL,
	"badge" text,
	"steps_json" jsonb NOT NULL,
	"sentence_de" text NOT NULL,
	"sentence_en" text NOT NULL,
	"context" text NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"status" "content_status" DEFAULT 'draft'::"content_status" NOT NULL,
	"published_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "stories" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"kind" "story_kind" NOT NULL,
	"profession_id" uuid NOT NULL,
	"slug" text NOT NULL,
	"level" "cefr_level" NOT NULL,
	"title" text NOT NULL,
	"title_en" text NOT NULL,
	"text_de" text NOT NULL,
	"text_en" text NOT NULL,
	"key_words_json" jsonb DEFAULT '[]' NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"status" "content_status" DEFAULT 'draft'::"content_status" NOT NULL,
	"published_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "story_intros" (
	"kind" "story_kind",
	"profession_id" uuid,
	"intro" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "story_intros_pkey" PRIMARY KEY("kind","profession_id")
);
--> statement-breakpoint
CREATE INDEX "idx_exam_parts_section_sort" ON "exam_parts" ("exam_section_id","sort_order");--> statement-breakpoint
CREATE UNIQUE INDEX "uq_exam_sections_mock_section" ON "exam_sections" ("mock_exam_id","section");--> statement-breakpoint
CREATE INDEX "idx_exercises_lesson" ON "exercises" ("lesson_id","sort_order");--> statement-breakpoint
CREATE INDEX "idx_exercises_story" ON "exercises" ("story_id","sort_order");--> statement-breakpoint
CREATE INDEX "idx_exercises_exam_part" ON "exercises" ("exam_part_id","group_index","sort_order");--> statement-breakpoint
CREATE INDEX "idx_lessons_status_level_sort" ON "lessons" ("status","level","sort_order");--> statement-breakpoint
CREATE INDEX "idx_mock_exams_status_sort" ON "mock_exams" ("status","sort_order");--> statement-breakpoint
CREATE INDEX "idx_roadmap_items_level_kind_sort" ON "roadmap_items" ("level","kind","sort_order");--> statement-breakpoint
CREATE INDEX "idx_roadmap_items_lesson" ON "roadmap_items" ("lesson_id");--> statement-breakpoint
CREATE INDEX "idx_say_it_challenges_status_sort" ON "say_it_challenges" ("status","sort_order");--> statement-breakpoint
CREATE UNIQUE INDEX "uq_stories_kind_profession_slug" ON "stories" ("kind","profession_id","slug");--> statement-breakpoint
CREATE INDEX "idx_stories_listing" ON "stories" ("kind","profession_id","status","sort_order");--> statement-breakpoint
ALTER TABLE "exam_parts" ADD CONSTRAINT "exam_parts_exam_section_id_exam_sections_id_fkey" FOREIGN KEY ("exam_section_id") REFERENCES "exam_sections"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "exam_sections" ADD CONSTRAINT "exam_sections_mock_exam_id_mock_exams_id_fkey" FOREIGN KEY ("mock_exam_id") REFERENCES "mock_exams"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "exercises" ADD CONSTRAINT "exercises_lesson_id_lessons_id_fkey" FOREIGN KEY ("lesson_id") REFERENCES "lessons"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "exercises" ADD CONSTRAINT "exercises_story_id_stories_id_fkey" FOREIGN KEY ("story_id") REFERENCES "stories"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "exercises" ADD CONSTRAINT "exercises_exam_part_id_exam_parts_id_fkey" FOREIGN KEY ("exam_part_id") REFERENCES "exam_parts"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "roadmap_items" ADD CONSTRAINT "roadmap_items_level_roadmap_levels_level_fkey" FOREIGN KEY ("level") REFERENCES "roadmap_levels"("level") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "roadmap_items" ADD CONSTRAINT "roadmap_items_lesson_id_lessons_id_fkey" FOREIGN KEY ("lesson_id") REFERENCES "lessons"("id") ON DELETE SET NULL;--> statement-breakpoint
ALTER TABLE "stories" ADD CONSTRAINT "stories_profession_id_professions_id_fkey" FOREIGN KEY ("profession_id") REFERENCES "professions"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "story_intros" ADD CONSTRAINT "story_intros_profession_id_professions_id_fkey" FOREIGN KEY ("profession_id") REFERENCES "professions"("id") ON DELETE CASCADE;