-- Fix: authenticated role must EXECUTE is_admin() for RLS policies that reference it.
-- Without this grant, profile reads fail with:
--   permission denied for function is_admin (42501)

GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;

DROP POLICY IF EXISTS "Super admins can read all profiles" ON profiles;
DROP POLICY IF EXISTS "Users can read own profile" ON profiles;

CREATE POLICY "Users read own profile" ON profiles FOR SELECT TO authenticated
  USING ((SELECT auth.uid()) = id);

CREATE POLICY "Super admins read all profiles" ON profiles FOR SELECT TO authenticated
  USING ((SELECT public.is_admin()));
