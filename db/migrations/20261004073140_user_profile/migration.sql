-- Backfill: turn existing usernames (or the email local part) into valid,
-- unique lowercase handles before the unique index and CHECK are added.
UPDATE "user" u SET "username" = sub.handle
FROM (
  SELECT id,
    CASE WHEN rn = 1 THEN base ELSE left(base, 25) || '_' || rn END AS handle
  FROM (
    SELECT id, base,
      row_number() OVER (PARTITION BY base ORDER BY created_at, id) AS rn
    FROM (
      SELECT id, created_at,
        rpad(left(regexp_replace(lower(coalesce(nullif(trim("username"), ''), split_part(email, '@', 1))), '[^a-z0-9_]', '_', 'g'), 30), 3, '_') AS base
      FROM "user"
    ) normalized
  ) ranked
) sub
WHERE u.id = sub.id;--> statement-breakpoint
ALTER TABLE "user" ADD COLUMN "bio" text;--> statement-breakpoint
ALTER TABLE "user" ADD COLUMN "profession_id" uuid;--> statement-breakpoint
CREATE UNIQUE INDEX "idx_user_username" ON "user" ("username");--> statement-breakpoint
ALTER TABLE "user" ADD CONSTRAINT "user_profession_id_professions_id_fkey" FOREIGN KEY ("profession_id") REFERENCES "professions"("id") ON DELETE SET NULL;--> statement-breakpoint
ALTER TABLE "user" ADD CONSTRAINT "user_username_format_check" CHECK ("username" ~ '^[a-z0-9_]{3,30}$');--> statement-breakpoint
ALTER TABLE "user" ADD CONSTRAINT "user_bio_length_check" CHECK (char_length("bio") <= 280);