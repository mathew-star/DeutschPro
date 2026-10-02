import { setDefaultResultOrder } from "node:dns";
import { setDefaultAutoSelectFamilyAttemptTimeout } from "node:net";

/**
 * Prefer IPv4 and give each connection attempt 3s. On networks without IPv6
 * (e.g. WSL), Node's 250ms happy-eyeballs default makes Neon connections fail
 * intermittently with "fetch failed" / ETIMEDOUT. Harmless elsewhere.
 */
export function applyNetworkDefaults(): void {
  setDefaultResultOrder("ipv4first");
  setDefaultAutoSelectFamilyAttemptTimeout(3000);
}
