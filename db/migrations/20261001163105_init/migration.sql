CREATE TYPE "blog_status" AS ENUM('pending', 'approved', 'rejected', 'featured');--> statement-breakpoint
CREATE TYPE "cefr_level" AS ENUM('A1', 'A2', 'B1', 'B2', 'C1', 'C2');--> statement-breakpoint
CREATE TYPE "difficulty_level" AS ENUM('beginner', 'intermediate', 'advanced');--> statement-breakpoint
CREATE TYPE "profession_category" AS ENUM('healthcare', 'trades', 'engineering', 'services', 'other');--> statement-breakpoint
CREATE TYPE "skill_tag" AS ENUM('grammar', 'vocabulary', 'reading', 'comprehension');--> statement-breakpoint
CREATE TYPE "test_type" AS ENUM('general', 'profession');--> statement-breakpoint
CREATE TYPE "vocab_category_tag" AS ENUM('tool', 'action', 'safety', 'communication', 'other');--> statement-breakpoint
CREATE TABLE "account" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"account_id" text NOT NULL,
	"provider_id" text NOT NULL,
	"user_id" uuid NOT NULL,
	"access_token" text,
	"refresh_token" text,
	"id_token" text,
	"access_token_expires_at" timestamp with time zone,
	"refresh_token_expires_at" timestamp with time zone,
	"scope" text,
	"password" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "rate_limit" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"key" text NOT NULL UNIQUE,
	"count" integer NOT NULL,
	"last_request" bigint NOT NULL
);
--> statement-breakpoint
CREATE TABLE "session" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"expires_at" timestamp with time zone NOT NULL,
	"token" text NOT NULL UNIQUE,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"ip_address" text,
	"user_agent" text,
	"user_id" uuid NOT NULL
);
--> statement-breakpoint
CREATE TABLE "user" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"name" text NOT NULL,
	"email" text NOT NULL UNIQUE,
	"email_verified" boolean DEFAULT false NOT NULL,
	"image" text,
	"username" text,
	"role" text DEFAULT 'user' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "user_role_check" CHECK ("role" IN ('user', 'moderator', 'editor', 'admin', 'super_admin'))
);
--> statement-breakpoint
CREATE TABLE "verification" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"identifier" text NOT NULL,
	"value" text NOT NULL,
	"expires_at" timestamp with time zone NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "professions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"slug" text NOT NULL UNIQUE,
	"name_en" text NOT NULL,
	"name_de" text NOT NULL,
	"category" "profession_category" NOT NULL,
	"description" text,
	"icon_url" text,
	"is_active" boolean DEFAULT true NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "questions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"question_text" text NOT NULL,
	"option_a" text NOT NULL,
	"option_b" text NOT NULL,
	"option_c" text NOT NULL,
	"option_d" text NOT NULL,
	"correct_option" smallint NOT NULL,
	"explanation" text,
	"cefr_level" "cefr_level" NOT NULL,
	"skill_tag" "skill_tag" NOT NULL,
	"profession_id" uuid,
	"difficulty_score" smallint DEFAULT 5 NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "questions_correct_option_check" CHECK ("correct_option" BETWEEN 0 AND 3),
	CONSTRAINT "questions_difficulty_score_check" CHECK ("difficulty_score" BETWEEN 1 AND 10)
);
--> statement-breakpoint
CREATE TABLE "vocab_items" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"profession_id" uuid,
	"word_de" text NOT NULL,
	"word_en" text NOT NULL,
	"sentence_de" text,
	"sentence_en" text,
	"pronunciation_ipa" text,
	"image_url" text,
	"category_tag" "vocab_category_tag" DEFAULT 'other'::"vocab_category_tag" NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "test_sessions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"session_token" uuid DEFAULT gen_random_uuid() NOT NULL,
	"test_type" "test_type" NOT NULL,
	"profession_id" uuid,
	"difficulty_level" "difficulty_level",
	"questions_json" jsonb DEFAULT '[]' NOT NULL,
	"answers_json" jsonb,
	"score_percent" numeric(5,2),
	"cefr_estimate" "cefr_level",
	"ai_summary" text,
	"settings_json" jsonb NOT NULL,
	"skill_breakdown_json" jsonb,
	"ai_cache_key" text,
	"ip_hash" text,
	"completed_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "blog_posts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"user_id" uuid NOT NULL,
	"title" text NOT NULL,
	"slug" text NOT NULL UNIQUE,
	"body_markdown" text NOT NULL,
	"profession_tag" text,
	"level_tag" text,
	"status" "blog_status" DEFAULT 'pending'::"blog_status" NOT NULL,
	"upvotes" integer DEFAULT 0 NOT NULL,
	"view_count" integer DEFAULT 0 NOT NULL,
	"rejection_reason" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"published_at" timestamp with time zone,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "blog_upvote_tokens" (
	"post_id" uuid,
	"voter_hash" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "blog_upvote_tokens_pkey" PRIMARY KEY("post_id","voter_hash")
);
--> statement-breakpoint
CREATE TABLE "comments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"post_id" uuid NOT NULL,
	"user_id" uuid NOT NULL,
	"body" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "rate_limits" (
	"key" text PRIMARY KEY,
	"count" integer NOT NULL,
	"window_start" timestamp with time zone NOT NULL
);
--> statement-breakpoint
CREATE INDEX "idx_account_user_id" ON "account" ("user_id");--> statement-breakpoint
CREATE INDEX "idx_session_user_id" ON "session" ("user_id");--> statement-breakpoint
CREATE INDEX "idx_user_admin_role" ON "user" ("role") WHERE "role" IN ('admin', 'super_admin');--> statement-breakpoint
CREATE INDEX "idx_verification_identifier" ON "verification" ("identifier");--> statement-breakpoint
CREATE INDEX "idx_professions_category" ON "professions" ("category");--> statement-breakpoint
CREATE INDEX "idx_professions_active_sort" ON "professions" ("is_active","sort_order");--> statement-breakpoint
CREATE INDEX "idx_questions_sampling" ON "questions" ("is_active","profession_id","cefr_level","skill_tag");--> statement-breakpoint
CREATE INDEX "idx_questions_profession_id" ON "questions" ("profession_id");--> statement-breakpoint
CREATE INDEX "idx_questions_created_at" ON "questions" ("created_at" DESC NULLS LAST);--> statement-breakpoint
CREATE INDEX "idx_vocab_items_sort_order" ON "vocab_items" ("profession_id","sort_order") WHERE "profession_id" IS NOT NULL;--> statement-breakpoint
CREATE INDEX "idx_vocab_items_general_sort_order" ON "vocab_items" ("sort_order") WHERE "profession_id" IS NULL;--> statement-breakpoint
CREATE UNIQUE INDEX "idx_test_sessions_session_token" ON "test_sessions" ("session_token");--> statement-breakpoint
CREATE INDEX "idx_test_sessions_type_created" ON "test_sessions" ("test_type","created_at");--> statement-breakpoint
CREATE INDEX "idx_test_sessions_profession_created" ON "test_sessions" ("profession_id","created_at");--> statement-breakpoint
CREATE INDEX "idx_test_sessions_ai_cache_key" ON "test_sessions" ("ai_cache_key");--> statement-breakpoint
CREATE INDEX "idx_test_sessions_completed_at" ON "test_sessions" ("completed_at");--> statement-breakpoint
CREATE INDEX "idx_blog_posts_status_published" ON "blog_posts" ("status","published_at" DESC NULLS LAST);--> statement-breakpoint
CREATE INDEX "idx_blog_posts_user_id" ON "blog_posts" ("user_id");--> statement-breakpoint
CREATE INDEX "idx_blog_posts_created_at" ON "blog_posts" ("created_at" DESC NULLS LAST);--> statement-breakpoint
CREATE INDEX "idx_comments_post_created" ON "comments" ("post_id","created_at");--> statement-breakpoint
CREATE INDEX "idx_comments_user_id" ON "comments" ("user_id");--> statement-breakpoint
ALTER TABLE "account" ADD CONSTRAINT "account_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "session" ADD CONSTRAINT "session_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "questions" ADD CONSTRAINT "questions_profession_id_professions_id_fkey" FOREIGN KEY ("profession_id") REFERENCES "professions"("id") ON DELETE SET NULL;--> statement-breakpoint
ALTER TABLE "vocab_items" ADD CONSTRAINT "vocab_items_profession_id_professions_id_fkey" FOREIGN KEY ("profession_id") REFERENCES "professions"("id") ON DELETE SET NULL;--> statement-breakpoint
ALTER TABLE "test_sessions" ADD CONSTRAINT "test_sessions_profession_id_professions_id_fkey" FOREIGN KEY ("profession_id") REFERENCES "professions"("id") ON DELETE SET NULL;--> statement-breakpoint
ALTER TABLE "blog_posts" ADD CONSTRAINT "blog_posts_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "blog_upvote_tokens" ADD CONSTRAINT "blog_upvote_tokens_post_id_blog_posts_id_fkey" FOREIGN KEY ("post_id") REFERENCES "blog_posts"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "comments" ADD CONSTRAINT "comments_post_id_blog_posts_id_fkey" FOREIGN KEY ("post_id") REFERENCES "blog_posts"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "comments" ADD CONSTRAINT "comments_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE;