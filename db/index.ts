import "server-only";
import { serverEnv } from "@/lib/env";
import { createDb } from "./client";

/**
 * Single Neon HTTP client for the app. Each query is one HTTP round-trip, which
 * suits serverless handlers. For multi-statement atomicity use `db.batch([...])`
 * (runs as one transaction) or a single CTE statement.
 */
export const db = createDb(serverEnv().DATABASE_URL);

export type { Db } from "./client";
