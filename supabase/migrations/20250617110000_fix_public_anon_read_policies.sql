-- Fix public (anon) read access for professions, questions, vocab, blog, comments.
--
-- Problem: policies like `is_active = true OR is_admin()` still evaluate is_admin()
-- for the anon role, which lacks EXECUTE on is_admin() → 42501 permission denied.
-- Split into simple public policies (no is_admin) + separate admin policies.

-- professions
DROP POLICY IF EXISTS "Public read active professions" ON professions;
CREATE POLICY "Public read active professions" ON professions
  FOR SELECT
  USING (is_active = true);

CREATE POLICY "Admin read all professions" ON professions
  FOR SELECT TO authenticated
  USING (public.is_admin());

-- questions
DROP POLICY IF EXISTS "Public read active questions" ON questions;
CREATE POLICY "Public read active questions" ON questions
  FOR SELECT
  USING (is_active = true);

CREATE POLICY "Admin read all questions" ON questions
  FOR SELECT TO authenticated
  USING (public.is_admin());

-- vocab_items
DROP POLICY IF EXISTS "Public read active vocab" ON vocab_items;
CREATE POLICY "Public read active vocab" ON vocab_items
  FOR SELECT
  USING (is_active = true);

CREATE POLICY "Admin read all vocab" ON vocab_items
  FOR SELECT TO authenticated
  USING (public.is_admin());

-- blog_posts
DROP POLICY IF EXISTS "Public read approved blog posts" ON blog_posts;
CREATE POLICY "Public read approved blog posts" ON blog_posts
  FOR SELECT
  USING (status IN ('approved', 'featured'));

CREATE POLICY "Authors read own blog posts" ON blog_posts
  FOR SELECT TO authenticated
  USING ((SELECT auth.uid()) = user_id);

CREATE POLICY "Admin read all blog posts" ON blog_posts
  FOR SELECT TO authenticated
  USING (public.is_admin());

-- comments
DROP POLICY IF EXISTS "Public read comments on approved posts" ON comments;
CREATE POLICY "Public read comments on approved posts" ON comments
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM blog_posts bp
      WHERE bp.id = post_id AND bp.status IN ('approved', 'featured')
    )
  );

CREATE POLICY "Admin read all comments" ON comments
  FOR SELECT TO authenticated
  USING (public.is_admin());
