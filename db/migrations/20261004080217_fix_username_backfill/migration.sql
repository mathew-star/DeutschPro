-- Corrects 20261004073140_user_profile: its backfill used rpad(x, 3, '_'),
-- which also TRUNCATES to 3 characters ("admin" -> "adm"). Recompute every
-- handle from the display name (falling back to the email local part), only
-- padding names shorter than 3. Safe: handles were not user-chosen yet.
UPDATE "user" u SET "username" = sub.handle
FROM (
  SELECT id,
    CASE WHEN rn = 1 THEN base ELSE left(base, 25) || '_' || rn END AS handle
  FROM (
    SELECT id, base,
      row_number() OVER (PARTITION BY base ORDER BY created_at, id) AS rn
    FROM (
      SELECT id, created_at,
        CASE WHEN length(cleaned) < 3 THEN rpad(cleaned, 3, '_') ELSE cleaned END AS base
      FROM (
        SELECT id, created_at,
          left(regexp_replace(lower(coalesce(nullif(trim("name"), ''), split_part(email, '@', 1))), '[^a-z0-9_]', '_', 'g'), 30) AS cleaned
        FROM "user"
      ) c
    ) normalized
  ) ranked
) sub
WHERE u.id = sub.id;
