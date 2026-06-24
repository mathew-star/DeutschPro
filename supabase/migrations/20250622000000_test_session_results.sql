-- Test session durability for the public question-taking feature.
--
-- The public flow creates a session (anon INSERT is already allowed), then a
-- server-only service-role client samples/grades/reads it. These columns make
-- result pages and AI caching robust without exposing answer keys to clients.

-- Settings chosen by the user (difficulty, question count, timer, skill focus).
ALTER TABLE test_sessions
  ADD COLUMN IF NOT EXISTS settings_json JSONB NOT NULL DEFAULT '{}'::jsonb;

-- Per-skill correct/total breakdown computed at grading time.
ALTER TABLE test_sessions
  ADD COLUMN IF NOT EXISTS skill_breakdown_json JSONB;

-- Stable hash of the result pattern so identical outcomes reuse a cached AI summary.
ALTER TABLE test_sessions
  ADD COLUMN IF NOT EXISTS ai_cache_key TEXT;

-- "mixed" difficulty has no single enum value; store the canonical preset in
-- settings_json and allow the enum column to be null for mixed sessions.
ALTER TABLE test_sessions
  ALTER COLUMN difficulty_level DROP NOT NULL;

-- Public token lookups + analytics access paths.
CREATE UNIQUE INDEX IF NOT EXISTS idx_test_sessions_session_token
  ON test_sessions(session_token);
CREATE INDEX IF NOT EXISTS idx_test_sessions_type_created
  ON test_sessions(test_type, created_at);
CREATE INDEX IF NOT EXISTS idx_test_sessions_profession_created
  ON test_sessions(profession_id, created_at);
CREATE INDEX IF NOT EXISTS idx_test_sessions_ai_cache_key
  ON test_sessions(ai_cache_key);
