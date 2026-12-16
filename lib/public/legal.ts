import { CONTACT_EMAIL } from "@/lib/public/contact";

export const IMPRESSUM_PATH = "/impressum";
export const PRIVACY_PATH = "/privacy";

/** Date the legal texts were last reviewed. Update it whenever either page changes. */
export const LEGAL_UPDATED = "16 December 2026";

export interface LegalPerson {
  name: string;
  /** Postal address, one line per entry. A real address, not a P.O. box. */
  address: readonly string[];
}

/**
 * The people who run WortSchicht (§ 5 DDG) and are the controllers under the GDPR.
 * They are also responsible for editorial content (§ 18 (2) MStV).
 */
export const OPERATORS: readonly LegalPerson[] = [
  {
    name: "Jerin Joseph Sebastian",
    address: ["Kizzhakepurth House", "Nellipaliy P.O.", "Punalur 691305", "Kerala, India"],
  },
  {
    name: "Mathew Joseph",
    address: ["Panjikaran House", "Nellipaliy P.O.", "Punalur 691305", "Kerala, India"],
  },
];

export const LEGAL_EMAIL = CONTACT_EMAIL;
