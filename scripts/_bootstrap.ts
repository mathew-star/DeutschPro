/**
 * Side-effect import for every CLI script (import it first).
 *
 * - Loads .env.
 * - Applies the same network defaults as the app (lib/net-defaults.ts).
 */
import "dotenv/config";
import { applyNetworkDefaults } from "../lib/net-defaults";

applyNetworkDefaults();

/** Message plus the nested `cause` chain — Drizzle hides the real DB error there. */
export function describeError(error: unknown): string {
  const parts: string[] = [];
  const seen = new Set<unknown>();
  let current: unknown = error;
  while (current && !seen.has(current) && parts.length < 6) {
    seen.add(current);
    if (current instanceof Error) {
      const code = (current as { code?: unknown }).code;
      parts.push(`${current.message}${code ? ` [${String(code)}]` : ""}`);
      current = current.cause ?? (current as { sourceError?: unknown }).sourceError;
    } else {
      parts.push(String(current));
      break;
    }
  }
  return parts.join("\n  caused by: ");
}

export function exitWithError(error: unknown): never {
  console.error(describeError(error));
  process.exit(1);
}
