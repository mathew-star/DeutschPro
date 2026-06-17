#!/usr/bin/env npx tsx
/**
 * Seeds the initial super-admin user via Supabase Auth Admin API.
 *
 * Requires SUPABASE_SERVICE_ROLE_KEY in .env (Dashboard → Settings → API).
 *
 * Usage:
 *   pnpm seed:admin
 *
 * Optional env overrides:
 *   ADMIN_SEED_EMAIL    (default: admin@deutschpro.dev)
 *   ADMIN_SEED_PASSWORD (default: DeutschPro!Admin2026)
 *   ADMIN_SEED_USERNAME (default: derived from email)
 */

import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { seedAdminUser } from "./seed-admin";

function loadEnvFile() {
  const envPath = resolve(process.cwd(), ".env");
  if (!existsSync(envPath)) return;

  const content = readFileSync(envPath, "utf8");
  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const value = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
    if (!process.env[key]) process.env[key] = value;
  }
}

async function main() {
  loadEnvFile();

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const email = process.env.ADMIN_SEED_EMAIL ?? "admin@deutschpro.dev";
  const password = process.env.ADMIN_SEED_PASSWORD ?? "DeutschPro!Admin2026";
  const username = process.env.ADMIN_SEED_USERNAME;

  if (!supabaseUrl) {
    console.error("Missing NEXT_PUBLIC_SUPABASE_URL in .env");
    process.exit(1);
  }

  if (!serviceRoleKey) {
    console.error(
      "Missing SUPABASE_SERVICE_ROLE_KEY in .env\n" +
        "Get it from: Supabase Dashboard → Project Settings → API → service_role (secret)"
    );
    process.exit(1);
  }

  console.log(`Seeding super-admin: ${email}`);

  const result = await seedAdminUser({
    supabaseUrl,
    serviceRoleKey,
    email,
    password,
    username,
  });

  console.log(
    result.created
      ? `Created new admin (id: ${result.userId}, role: ${result.role})`
      : `Updated existing user (id: ${result.userId}, role: ${result.role})`
  );
  console.log(`Sign in at /admin/login with:\n  Email:    ${email}\n  Password: ${password}`);
  console.log("\nChange the password after first login in production.");
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
