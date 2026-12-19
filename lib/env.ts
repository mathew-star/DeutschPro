import { z } from "zod";

const optional = z
  .string()
  .optional()
  .transform((v) => (v && v.trim() ? v.trim() : undefined));

const serverEnvSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DATABASE_URL: z.url(),
  BETTER_AUTH_SECRET: z.string().min(32, "BETTER_AUTH_SECRET must be at least 32 characters"),
  BETTER_AUTH_URL: z.url(),
  NEXT_PUBLIC_SITE_URL: z.url(),
  GROQ_API_KEY: optional,
  GROQ_MODEL: optional,
  IP_HASH_SALT: z.string().min(16, "IP_HASH_SALT must be at least 16 characters"),
  VOTER_TOKEN_SECRET: z.string().min(32, "VOTER_TOKEN_SECRET must be at least 32 characters"),
  GOOGLE_CLIENT_ID: optional,
  GOOGLE_CLIENT_SECRET: optional,
  RESEND_API_KEY: optional,
  /** e.g. `WortSchicht <hello@mail.example.com>`, on a domain verified in Resend. */
  EMAIL_FROM: optional,
  /** Firebase service account that sends reminders (FCM HTTP v1). Both or neither. */
  FIREBASE_CLIENT_EMAIL: optional,
  FIREBASE_PRIVATE_KEY: optional,
  /** Bearer secret the external scheduler sends to /api/cron/*. */
  CRON_SECRET: z
    .string()
    .optional()
    .transform((v) => (v && v.trim() ? v.trim() : undefined))
    .refine((v) => v === undefined || v.length >= 32, "CRON_SECRET must be at least 32 characters"),
}).superRefine((env, ctx) => {
  if (Boolean(env.FIREBASE_CLIENT_EMAIL) !== Boolean(env.FIREBASE_PRIVATE_KEY)) {
    ctx.addIssue({
      code: "custom",
      path: [env.FIREBASE_CLIENT_EMAIL ? "FIREBASE_PRIVATE_KEY" : "FIREBASE_CLIENT_EMAIL"],
      message: "Set both FIREBASE_CLIENT_EMAIL and FIREBASE_PRIVATE_KEY, or neither",
    });
  }
  // Resend's shared test sender only delivers to the Resend account owner, so a
  // production deploy without a verified sender would silently drop every email.
  if (env.NODE_ENV === "production" && env.RESEND_API_KEY && !env.EMAIL_FROM) {
    ctx.addIssue({
      code: "custom",
      path: ["EMAIL_FROM"],
      message: "EMAIL_FROM is required in production when RESEND_API_KEY is set",
    });
  }
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

let cached: ServerEnv | null = null;

/**
 * Validated server env, parsed once on first use. Throws with every missing or
 * invalid variable listed so a misconfigured deploy fails loudly and early.
 */
export function serverEnv(): ServerEnv {
  if (cached) return cached;
  const parsed = serverEnvSchema.safeParse(process.env);
  if (!parsed.success) {
    const issues = parsed.error.issues
      .map((i) => `  - ${i.path.join(".")}: ${i.message}`)
      .join("\n");
    throw new Error(`Invalid server environment:\n${issues}`);
  }
  cached = parsed.data;
  return cached;
}
