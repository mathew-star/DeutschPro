CREATE TYPE "level_feedback_rating" AS ENUM('accurate', 'too_high', 'too_low');--> statement-breakpoint
CREATE TABLE "result_feedback" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"session_id" uuid NOT NULL,
	"rating" "level_feedback_rating" NOT NULL,
	"comment" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX "idx_result_feedback_session" ON "result_feedback" ("session_id");--> statement-breakpoint
CREATE INDEX "idx_result_feedback_created" ON "result_feedback" ("created_at");--> statement-breakpoint
ALTER TABLE "result_feedback" ADD CONSTRAINT "result_feedback_session_id_test_sessions_id_fkey" FOREIGN KEY ("session_id") REFERENCES "test_sessions"("id") ON DELETE CASCADE;