-- Add is_super_admin to profiles (public user model)
-- Supabase Auth (auth.users) holds credentials; profiles extends it.

ALTER TABLE profiles
  ADD COLUMN IF NOT EXISTS email TEXT,
  ADD COLUMN IF NOT EXISTS is_super_admin BOOLEAN NOT NULL DEFAULT false;

UPDATE profiles p
SET email = u.email
FROM auth.users u
WHERE p.id = u.id AND p.email IS NULL;

UPDATE profiles
SET is_super_admin = true
WHERE role = 'admin'::user_role;

CREATE INDEX IF NOT EXISTS idx_profiles_is_super_admin ON profiles(is_super_admin)
  WHERE is_super_admin = true;
CREATE INDEX IF NOT EXISTS idx_profiles_email ON profiles(email);

CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles
    WHERE id = (SELECT auth.uid()) AND is_super_admin = true
  );
$$ LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public;

REVOKE ALL ON FUNCTION is_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;

CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, username, email, is_super_admin)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'username', split_part(NEW.email, '@', 1)),
    NEW.email,
    false
  )
  ON CONFLICT (id) DO UPDATE SET
    email = EXCLUDED.email,
    updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

REVOKE ALL ON FUNCTION handle_new_user() FROM PUBLIC, anon, authenticated;

DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE TO authenticated
  USING ((SELECT auth.uid()) = id)
  WITH CHECK (
    (SELECT auth.uid()) = id
    AND is_super_admin = (
      SELECT p.is_super_admin FROM profiles p WHERE p.id = (SELECT auth.uid())
    )
  );

DROP POLICY IF EXISTS "Admins can read all profiles" ON profiles;
CREATE POLICY "Super admins can read all profiles" ON profiles FOR SELECT TO authenticated
  USING (is_admin() OR (SELECT auth.uid()) = id);
