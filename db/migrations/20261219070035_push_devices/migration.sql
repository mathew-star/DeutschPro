CREATE TABLE "push_devices" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"fid" text NOT NULL,
	"secret_hash" text NOT NULL,
	"user_id" uuid,
	"time_zone" text NOT NULL,
	"reminder_minute" smallint NOT NULL,
	"last_practice_day" date,
	"streak" smallint DEFAULT 0 NOT NULL,
	"due_count" smallint DEFAULT 0 NOT NULL,
	"engaged_day" date NOT NULL,
	"last_sent_day" date,
	"next_send_at" timestamp with time zone,
	"failure_count" smallint DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "push_devices_reminder_minute_check" CHECK ("reminder_minute" BETWEEN 420 AND 1290),
	CONSTRAINT "push_devices_counts_check" CHECK ("streak" >= 0 AND "due_count" >= 0 AND "failure_count" >= 0)
);
--> statement-breakpoint
CREATE UNIQUE INDEX "uq_push_devices_fid" ON "push_devices" ("fid");--> statement-breakpoint
CREATE INDEX "idx_push_devices_user" ON "push_devices" ("user_id");--> statement-breakpoint
CREATE INDEX "idx_push_devices_next_send" ON "push_devices" ("next_send_at") WHERE "next_send_at" IS NOT NULL;--> statement-breakpoint
ALTER TABLE "push_devices" ADD CONSTRAINT "push_devices_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE SET NULL;