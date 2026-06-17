-- DeutschPro initial schema
-- Apply via: supabase db push (local) or Supabase MCP apply_migration

-- Enums
CREATE TYPE profession_category AS ENUM ('healthcare', 'trades', 'engineering', 'services', 'other');
CREATE TYPE cefr_level AS ENUM ('A1', 'A2', 'B1', 'B2', 'C1', 'C2');
CREATE TYPE skill_tag AS ENUM ('grammar', 'vocabulary', 'reading', 'comprehension');
CREATE TYPE vocab_category_tag AS ENUM ('tool', 'action', 'safety', 'communication', 'other');
CREATE TYPE test_type AS ENUM ('general', 'profession');
CREATE TYPE difficulty_level AS ENUM ('beginner', 'intermediate', 'advanced');
CREATE TYPE blog_status AS ENUM ('pending', 'approved', 'rejected', 'featured');
CREATE TYPE user_role AS ENUM ('user', 'admin');

CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT,
  role user_role NOT NULL DEFAULT 'user',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE professions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name_en TEXT NOT NULL,
  name_de TEXT NOT NULL,
  category profession_category NOT NULL,
  description TEXT,
  icon_url TEXT,
  is_active BOOLEAN NOT NULL DEFAULT true,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question_text TEXT NOT NULL,
  option_a TEXT NOT NULL,
  option_b TEXT NOT NULL,
  option_c TEXT NOT NULL,
  option_d TEXT NOT NULL,
  correct_option SMALLINT NOT NULL CHECK (correct_option BETWEEN 0 AND 3),
  explanation TEXT,
  cefr_level cefr_level NOT NULL,
  skill_tag skill_tag NOT NULL,
  profession_id UUID REFERENCES professions(id) ON DELETE SET NULL,
  difficulty_score SMALLINT NOT NULL DEFAULT 5 CHECK (difficulty_score BETWEEN 1 AND 10),
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE vocab_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profession_id UUID NOT NULL REFERENCES professions(id) ON DELETE CASCADE,
  word_de TEXT NOT NULL,
  word_en TEXT NOT NULL,
  sentence_de TEXT,
  sentence_en TEXT,
  pronunciation_ipa TEXT,
  image_url TEXT,
  category_tag vocab_category_tag NOT NULL DEFAULT 'other',
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE test_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_token UUID NOT NULL DEFAULT gen_random_uuid(),
  test_type test_type NOT NULL,
  profession_id UUID REFERENCES professions(id) ON DELETE SET NULL,
  difficulty_level difficulty_level NOT NULL,
  questions_json JSONB NOT NULL DEFAULT '[]',
  answers_json JSONB,
  score_percent NUMERIC(5,2),
  cefr_estimate cefr_level,
  ai_summary TEXT,
  ip_hash TEXT,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  body_markdown TEXT NOT NULL,
  profession_tag TEXT,
  level_tag TEXT,
  status blog_status NOT NULL DEFAULT 'pending',
  upvotes INTEGER NOT NULL DEFAULT 0,
  rejection_reason TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  published_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID NOT NULL REFERENCES blog_posts(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  body TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_questions_cefr_level ON questions(cefr_level);
CREATE INDEX idx_questions_skill_tag ON questions(skill_tag);
CREATE INDEX idx_questions_profession_id ON questions(profession_id);
CREATE INDEX idx_questions_is_active ON questions(is_active);
CREATE INDEX idx_vocab_items_profession_id ON vocab_items(profession_id);
CREATE INDEX idx_vocab_items_sort_order ON vocab_items(profession_id, sort_order);
CREATE INDEX idx_blog_posts_status ON blog_posts(status);
CREATE INDEX idx_blog_posts_user_id ON blog_posts(user_id);
CREATE INDEX idx_test_sessions_completed_at ON test_sessions(completed_at);
CREATE INDEX idx_test_sessions_test_type ON test_sessions(test_type);
CREATE INDEX idx_professions_category ON professions(category);
CREATE INDEX idx_professions_is_active ON professions(is_active);

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER professions_updated_at BEFORE UPDATE ON professions
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER questions_updated_at BEFORE UPDATE ON questions
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER vocab_items_updated_at BEFORE UPDATE ON vocab_items
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER blog_posts_updated_at BEFORE UPDATE ON blog_posts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, username)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'username', split_part(NEW.email, '@', 1)));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles
    WHERE id = (SELECT auth.uid()) AND role = 'admin'
  );
$$ LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public;

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE professions ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE vocab_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE test_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own profile" ON profiles FOR SELECT TO authenticated
  USING ((SELECT auth.uid()) = id);
CREATE POLICY "Admins can read all profiles" ON profiles FOR SELECT TO authenticated
  USING (is_admin());
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE TO authenticated
  USING ((SELECT auth.uid()) = id) WITH CHECK ((SELECT auth.uid()) = id);

CREATE POLICY "Public read active professions" ON professions FOR SELECT
  USING (is_active = true OR is_admin());
CREATE POLICY "Admin manage professions" ON professions FOR ALL TO authenticated
  USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Public read active questions" ON questions FOR SELECT
  USING (is_active = true OR is_admin());
CREATE POLICY "Admin manage questions" ON questions FOR ALL TO authenticated
  USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Public read active vocab" ON vocab_items FOR SELECT
  USING (is_active = true OR is_admin());
CREATE POLICY "Admin manage vocab" ON vocab_items FOR ALL TO authenticated
  USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Anyone can create test sessions" ON test_sessions FOR INSERT
  WITH CHECK (true);
CREATE POLICY "Admin read test sessions" ON test_sessions FOR SELECT TO authenticated
  USING (is_admin());

CREATE POLICY "Public read approved blog posts" ON blog_posts FOR SELECT
  USING (status IN ('approved', 'featured') OR (SELECT auth.uid()) = user_id OR is_admin());
CREATE POLICY "Authors manage own posts" ON blog_posts FOR INSERT TO authenticated
  WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY "Authors update own pending posts" ON blog_posts FOR UPDATE TO authenticated
  USING ((SELECT auth.uid()) = user_id AND status = 'pending')
  WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY "Admin manage all blog posts" ON blog_posts FOR ALL TO authenticated
  USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Public read comments on approved posts" ON comments FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM blog_posts bp
    WHERE bp.id = post_id AND bp.status IN ('approved', 'featured')
  ) OR is_admin());
CREATE POLICY "Authenticated users create comments" ON comments FOR INSERT TO authenticated
  WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY "Admin manage comments" ON comments FOR ALL TO authenticated
  USING (is_admin()) WITH CHECK (is_admin());

GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON professions, questions, vocab_items, blog_posts, comments TO anon, authenticated;
GRANT INSERT ON test_sessions TO anon, authenticated;
GRANT ALL ON profiles, professions, questions, vocab_items, test_sessions, blog_posts, comments TO authenticated;
GRANT USAGE ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;

REVOKE ALL ON FUNCTION handle_new_user() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION is_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;
REVOKE ALL ON FUNCTION update_updated_at_column() FROM PUBLIC, anon, authenticated;
