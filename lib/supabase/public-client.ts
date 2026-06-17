import { createClient } from "@supabase/supabase-js";

/**
 * Cookieless anon Supabase client for public, read-only content.
 *
 * Unlike the SSR client in `server.ts`, this does not touch cookies, so it can
 * run inside `generateStaticParams` / statically generated pages without opting
 * them into dynamic rendering. Row-level security still restricts reads to
 * active, publicly visible rows.
 */
export function createPublicClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    }
  );
}
