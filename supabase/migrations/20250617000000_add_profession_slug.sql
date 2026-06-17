-- Add SEO slug to professions.
-- Powers public URLs like /vocabulary/nurse and /test/nurse.

ALTER TABLE professions ADD COLUMN slug TEXT;

-- Backfill from name_en, de-duplicating collisions deterministically.
UPDATE professions p
SET slug = sub.slug
FROM (
  SELECT
    id,
    base_slug
      || CASE WHEN rn > 1 THEN '-' || rn ELSE '' END AS slug
  FROM (
    SELECT
      id,
      regexp_replace(
        regexp_replace(lower(trim(name_en)), '[^a-z0-9]+', '-', 'g'),
        '(^-+|-+$)', '', 'g'
      ) AS base_slug,
      row_number() OVER (
        PARTITION BY regexp_replace(
          regexp_replace(lower(trim(name_en)), '[^a-z0-9]+', '-', 'g'),
          '(^-+|-+$)', '', 'g'
        )
        ORDER BY created_at, id
      ) AS rn
    FROM professions
  ) ranked
) sub
WHERE p.id = sub.id;

ALTER TABLE professions ALTER COLUMN slug SET NOT NULL;
CREATE UNIQUE INDEX idx_professions_slug ON professions(slug);
