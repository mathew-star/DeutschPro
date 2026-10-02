import { drizzle } from "drizzle-orm/neon-http";
import { applyNetworkDefaults } from "../lib/net-defaults";
import { relations } from "./relations";

// Every DB client goes through here (dev server, build workers, scripts).
applyNetworkDefaults();

/** Shared factory so `tsx` scripts (which can't import `server-only`) reuse the app's config. */
export function createDb(url: string) {
  return drizzle(url, { relations });
}

export type Db = ReturnType<typeof createDb>;
