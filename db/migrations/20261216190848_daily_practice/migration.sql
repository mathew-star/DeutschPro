CREATE TYPE "daily_activity_source" AS ENUM('live', 'import');--> statement-breakpoint
CREATE TYPE "daily_question_kind" AS ENUM('vocabulary', 'grammar', 'situation');--> statement-breakpoint
CREATE TYPE "daily_set_source" AS ENUM('auto', 'admin');--> statement-breakpoint
CREATE TABLE "daily_questions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"profession_id" uuid,
	"kind" "daily_question_kind" DEFAULT 'situation'::"daily_question_kind" NOT NULL,
	"level" "cefr_level",
	"prompt" text NOT NULL,
	"hint" text,
	"options_json" jsonb NOT NULL,
	"correct_index" smallint NOT NULL,
	"explanation" text NOT NULL,
	"scheduled_for" date,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "daily_questions_correct_index_check" CHECK ("correct_index" >= 0 AND "correct_index" < jsonb_array_length("options_json")),
	CONSTRAINT "daily_questions_options_check" CHECK (jsonb_array_length("options_json") BETWEEN 2 AND 4)
);
--> statement-breakpoint
CREATE TABLE "daily_sets" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"day" date NOT NULL,
	"profession_id" uuid,
	"word_json" jsonb,
	"questions_json" jsonb NOT NULL,
	"item_keys" text[] DEFAULT '{}'::text[] NOT NULL,
	"source" "daily_set_source" DEFAULT 'auto'::"daily_set_source" NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "uq_daily_sets_track_day" UNIQUE NULLS NOT DISTINCT("profession_id","day")
);
--> statement-breakpoint
CREATE TABLE "user_daily_activity" (
	"user_id" uuid,
	"day" date,
	"set_id" uuid,
	"answers" smallint[],
	"score" smallint,
	"total" smallint,
	"word_learned" boolean DEFAULT false NOT NULL,
	"reviewed" boolean DEFAULT false NOT NULL,
	"xp" smallint GENERATED ALWAYS AS (((CASE WHEN word_learned THEN 5 ELSE 0 END) + (CASE WHEN reviewed THEN 5 ELSE 0 END) + (CASE WHEN score IS NULL THEN 0 ELSE 10 + 2 * score END))::smallint) STORED NOT NULL,
	"source" "daily_activity_source" DEFAULT 'live'::"daily_activity_source" NOT NULL,
	"completed_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "user_daily_activity_pkey" PRIMARY KEY("user_id","day"),
	CONSTRAINT "user_daily_activity_score_check" CHECK ("score" IS NULL OR "score" BETWEEN 0 AND 10)
);
--> statement-breakpoint
ALTER TABLE "user" ADD COLUMN "show_activity" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "user" ADD COLUMN "daily_imported_at" timestamp with time zone;--> statement-breakpoint
CREATE INDEX "idx_daily_questions_track" ON "daily_questions" ("profession_id","is_active");--> statement-breakpoint
CREATE INDEX "idx_daily_questions_scheduled" ON "daily_questions" ("scheduled_for") WHERE "scheduled_for" IS NOT NULL;--> statement-breakpoint
CREATE INDEX "idx_user_daily_activity_day" ON "user_daily_activity" ("day");--> statement-breakpoint
ALTER TABLE "daily_questions" ADD CONSTRAINT "daily_questions_profession_id_professions_id_fkey" FOREIGN KEY ("profession_id") REFERENCES "professions"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "daily_sets" ADD CONSTRAINT "daily_sets_profession_id_professions_id_fkey" FOREIGN KEY ("profession_id") REFERENCES "professions"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "user_daily_activity" ADD CONSTRAINT "user_daily_activity_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "user_daily_activity" ADD CONSTRAINT "user_daily_activity_set_id_daily_sets_id_fkey" FOREIGN KEY ("set_id") REFERENCES "daily_sets"("id") ON DELETE SET NULL;