import "server-only";
import { createClient } from "@supabase/supabase-js";

/**
 * Server-only Supabase client using the service role key.
 *
 * This client BYPASSES row-level security, so it must NEVER be imported into a
 * client component or returned to the browser. It exists for trusted server
 * work that anon/auth clients cannot do safely:
 *   - sampling questions WITHOUT leaking `correct_option` to the browser
 *   - reading anonymous `test_sessions` by token (anon has no SELECT policy)
 *   - grading + persisting results
 *
 * The `server-only` import above makes a build fail loudly if this is ever
 * pulled into a client bundle.
 */
export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    throw new Error(
      "Supabase admin client requires NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY"
    );
  }

  return createClient(url, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
