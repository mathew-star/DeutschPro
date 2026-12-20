import { z } from "zod";
import { dayKeySchema, timeZoneSchema } from "@/lib/daily/schemas";
import { SITE_LANGS, type SiteLang } from "@/lib/public/site-langs";

/** Shapes shared by the reminder routes and the browser client. */

/** Reminders go out between 07:00 and 21:30 local time, never at night. */
export const REMINDER_MINUTE_MIN = 7 * 60;
export const REMINDER_MINUTE_MAX = 21 * 60 + 30;

export const reminderMinuteSchema = z.int().min(REMINDER_MINUTE_MIN).max(REMINDER_MINUTE_MAX);

/** The site language the reminder text is written in. */
export const reminderLangSchema = z.enum(SITE_LANGS.map((l) => l.value) as [SiteLang, ...SiteLang[]]);

/** Firebase Installation IDs are short base64url strings; legacy tokens are longer and contain ':'. */
export const fidSchema = z
  .string()
  .min(16)
  .max(256)
  .regex(/^[A-Za-z0-9_:-]+$/);

export const deviceStatusSchema = z.object({
  /** The last local day the five questions were finished, if known. */
  lastPracticeDay: dayKeySchema.nullable(),
  streak: z.int().min(0).max(3650),
  dueCount: z.int().min(0).max(9999),
});
export type DeviceStatus = z.infer<typeof deviceStatusSchema>;

const deviceAuth = {
  deviceId: z.uuid(),
  secret: z.string().min(32).max(128),
};

export const registerDeviceSchema = z.object({
  fid: fidSchema,
  timeZone: timeZoneSchema,
  reminderMinute: reminderMinuteSchema,
  // Optional so a page loaded before this field existed can still register.
  lang: reminderLangSchema.optional().default("en"),
  status: deviceStatusSchema,
});
export type RegisterDeviceRequest = z.infer<typeof registerDeviceSchema>;

export const updateDeviceSchema = z
  .object({
    ...deviceAuth,
    reminderMinute: reminderMinuteSchema.optional(),
    timeZone: timeZoneSchema.optional(),
    fid: fidSchema.optional(),
    lang: reminderLangSchema.optional(),
  })
  .refine((v) => v.reminderMinute !== undefined || v.timeZone !== undefined || v.fid !== undefined || v.lang !== undefined, {
    message: "Nothing to update",
  });
export type UpdateDeviceRequest = z.infer<typeof updateDeviceSchema>;

export const deleteDeviceSchema = z.object(deviceAuth);
export type DeleteDeviceRequest = z.infer<typeof deleteDeviceSchema>;

export const deviceStatusRequestSchema = z.object({
  ...deviceAuth,
  timeZone: timeZoneSchema,
  /** Sent on each visit, so a language change reaches the next reminder. */
  lang: reminderLangSchema.optional(),
  status: deviceStatusSchema,
});
export type DeviceStatusRequest = z.infer<typeof deviceStatusRequestSchema>;

export interface RegisterDeviceResponse {
  deviceId: string;
  secret: string;
}
