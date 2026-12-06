import "dotenv/config";
import { defineConfig } from "drizzle-kit";
import { applyNetworkDefaults } from "./lib/net-defaults";

// drizzle-kit runs in its own process; same IPv4/timeout fix as the app.
applyNetworkDefaults();

const url = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL_UNPOOLED (or DATABASE_URL) is required");

export default defineConfig({
  dialect: "postgresql",
  schema: "./db/schema/index.ts",
  out: "./db/migrations",
  dbCredentials: { url },
  strict: true,
  verbose: true,
});
