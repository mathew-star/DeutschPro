#!/usr/bin/env npx tsx
/**
 * Seeds (or resets the password of) the super-admin user in Neon.
 *
 * Usage:
 *   pnpm seed:admin
 *
 * Reads from .env:
 *   DATABASE_URL_UNPOOLED (or DATABASE_URL)
 *   ADMIN_SEED_EMAIL, ADMIN_SEED_PASSWORD (min 10 chars), ADMIN_SEED_USERNAME (optional)
 */

import { exitWithError } from "./_bootstrap";
import { createDb } from "../db/client";
import { seedAdminUser } from "./seed-admin";

async function main() {
  const url = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;
  const email = process.env.ADMIN_SEED_EMAIL;
  const password = process.env.ADMIN_SEED_PASSWORD;

  if (!url || !email || !password) {
    console.error("Missing DATABASE_URL_UNPOOLED, ADMIN_SEED_EMAIL or ADMIN_SEED_PASSWORD in .env");
    process.exit(1);
  }

  const result = await seedAdminUser(createDb(url), {
    email,
    password,
    username: process.env.ADMIN_SEED_USERNAME,
  });

  console.log(
    `${result.created ? "Created" : "Updated"} admin ${result.email} (id: ${result.userId}, role: ${result.role})`
  );
  console.log("Sign in at /admin/login. Change the password after first login in production.");
}

main().catch(exitWithError);
