-- Unify authorization: single text role column, drop is_super_admin + email duplication

DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
DROP POLICY IF EXISTS "Users read own profile" ON profiles;
DROP POLICY IF EXISTS "Super admins read all profiles" ON profiles;
DROP POLICY IF EXISTS "Super admins can read all profiles" ON profiles;
DROP POLICY IF EXISTS "Users can read own profile" ON profiles;

ALTER TABLE profiles ADD COLUMN IF NOT EXISTS role_text text;

UPDATE profiles SET role_text = CASE
  WHEN is_super_admin = true THEN 'super_admin'
  WHEN role::text = 'admin' THEN 'admin'
  ELSE COALESCE(role::text, 'user')
END
WHERE role_text IS NULL;

ALTER TABLE profiles DROP COLUMN IF EXISTS role;
ALTER TABLE profiles DROP COLUMN IF EXISTS is_super_admin;
ALTER TABLE profiles DROP COLUMN IF EXISTS email;

ALTER TABLE profiles RENAME COLUMN role_text TO role;

ALTER TABLE profiles
  ALTER COLUMN role SET NOT NULL,
  ALTER COLUMN role SET DEFAULT 'user';

ALTER TABLE profiles DROP CONSTRAINT IF EXISTS profiles_role_check;
ALTER TABLE profiles
  ADD CONSTRAINT profiles_role_check
  CHECK (role IN ('user', 'moderator', 'editor', 'admin', 'super_admin'));

DROP TYPE IF EXISTS user_role;

DROP INDEX IF EXISTS idx_profiles_is_super_admin;
DROP INDEX IF EXISTS idx_profiles_email;

CREATE INDEX IF NOT EXISTS idx_profiles_admin_role ON profiles(role)
  WHERE role IN ('admin', 'super_admin');

CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1
    FROM profiles
    WHERE id = (SELECT auth.uid())
      AND role IN ('admin', 'super_admin')
  );
$$ LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public;

REVOKE ALL ON FUNCTION is_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;

CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, username, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'username', split_part(NEW.email, '@', 1)),
    'user'
  )
  ON CONFLICT (id) DO UPDATE SET
    username = COALESCE(EXCLUDED.username, profiles.username),
    updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

REVOKE ALL ON FUNCTION handle_new_user() FROM PUBLIC, anon, authenticated;

CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE TO authenticated
  USING ((SELECT auth.uid()) = id)
  WITH CHECK (
    (SELECT auth.uid()) = id
    AND role = (
      SELECT p.role FROM profiles p WHERE p.id = (SELECT auth.uid())
    )
  );

CREATE POLICY "Users read own profile" ON profiles FOR SELECT TO authenticated
  USING ((SELECT auth.uid()) = id);

CREATE POLICY "Admins read all profiles" ON profiles FOR SELECT TO authenticated
  USING ((SELECT public.is_admin()));
