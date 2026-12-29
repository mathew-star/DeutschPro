import "server-only";
import { revalidatePath } from "next/cache";
import { after } from "next/server";
import { betterAuth } from "better-auth";
import { APIError } from "better-auth/api";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { db } from "@/db";
import * as schema from "@/db/schema";
import { serverEnv } from "@/lib/env";
import { hash, verify } from "@/lib/auth/password";
import { activeProfessionExists, findRoleByEmail, usernameTaken } from "@/db/queries/users";
import { BIO_MAX } from "@/lib/account/profile";
import {
  displayNameSchema,
  suggestUsername,
  usernameSchema,
  withSuffix,
} from "@/lib/auth/username";
import { isAdminRole } from "@/lib/types/roles";
import { authRateLimitStorage } from "@/lib/auth/rate-limit-storage";
import { OAUTH_PASSWORD_ONLY, refusesOAuth } from "@/lib/auth/oauth";
import { isEmailEnabled, sendEmail } from "@/lib/email/send";
import { passwordResetEmail, verifyEmailEmail, withVerifiedCallback } from "@/lib/email/templates";

function badRequest(message: string, code: string): never {
  throw new APIError("BAD_REQUEST", { message, code });
}

/** Validates a chosen handle and checks it's free (excluding the user's own). */
async function assertUsernameAvailable(raw: unknown, excludeUserId?: string): Promise<string> {
  const parsed = usernameSchema.safeParse(typeof raw === "string" ? raw : "");
  if (!parsed.success) badRequest(parsed.error.issues[0]?.message ?? "Invalid username", "INVALID_USERNAME");
  if (await usernameTaken(parsed.data, excludeUserId)) {
    badRequest("That username is already taken", "USERNAME_TAKEN");
  }
  return parsed.data;
}

/** For sign-ups that don't choose a handle (Google): derive a free one. */
async function generateUsername(source: string): Promise<string> {
  const base = suggestUsername(source);
  if (!(await usernameTaken(base))) return base;
  for (let i = 0; i < 5; i++) {
    const candidate = withSuffix(base, Math.floor(1000 + Math.random() * 9000));
    if (!(await usernameTaken(candidate))) return candidate;
  }
  return withSuffix(base, Date.now() % 1_000_000);
}

function cleanName(raw: unknown, fallback: string): string {
  const parsed = displayNameSchema.safeParse(typeof raw === "string" ? raw : "");
  return parsed.success ? parsed.data : fallback;
}

const env = serverEnv();
const emailEnabled = isEmailEnabled();

const google =
  env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET
    ? { clientId: env.GOOGLE_CLIENT_ID, clientSecret: env.GOOGLE_CLIENT_SECRET }
    : null;

export const auth = betterAuth({
  baseURL: env.BETTER_AUTH_URL,
  secret: env.BETTER_AUTH_SECRET,
  trustedOrigins: [env.NEXT_PUBLIC_SITE_URL],
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: {
      user: schema.user,
      session: schema.session,
      account: schema.account,
      verification: schema.verification,
      rateLimit: schema.rateLimit,
    },
  }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 10,
    maxPasswordLength: 128,
    password: { hash, verify },
    // Verification is offered, not required: accounts from before email
    // existed are unverified, and locking them out would strand them.
    requireEmailVerification: false,
    autoSignIn: true,
    ...(emailEnabled
      ? {
          sendResetPassword: async ({ user, url }) => {
            await sendEmail(user.email, passwordResetEmail({ name: user.name, url }));
          },
          resetPasswordTokenExpiresIn: 60 * 60,
          // Whoever reset the password may be locking out someone who stole it.
          revokeSessionsOnPasswordReset: true,
        }
      : {}),
  },
  ...(emailEnabled
    ? {
        emailVerification: {
          sendVerificationEmail: async ({ user, url }) => {
            await sendEmail(user.email, verifyEmailEmail({ name: user.name, url: withVerifiedCallback(url) }));
          },
          sendOnSignUp: true,
          autoSignInAfterVerification: true,
          expiresIn: 60 * 60 * 24,
        },
      }
    : {}),
  socialProviders: google ? { google } : {},
  user: {
    // Runs before every OAuth sign-in, account link and OAuth sign-up, and
    // fails closed. Admins are seeded with a verified email, so without this
    // Google would implicitly link to an admin account and open a session
    // through the public door instead of /admin/login.
    validateUserInfo: async ({ user, source }) => {
      if (source.method !== "oauth" || typeof user.email !== "string") return;
      const role = await findRoleByEmail(user.email.toLowerCase());
      if (refusesOAuth(role)) {
        return { error: OAUTH_PASSWORD_ONLY, errorDescription: "Sign in with your email and password." };
      }
    },
    additionalFields: {
      // Validated and uniqueness-checked in databaseHooks below, for every path
      // (sign-up, Google, /update-user, the account page).
      username: { type: "string", required: false, input: true },
      bio: { type: "string", required: false, input: true },
      professionId: { type: "string", required: false, input: true },
      // Never settable from sign-up/update; changed only by trusted server code.
      role: { type: "string", required: false, defaultValue: "user", input: false },
    },
    // Changing email needs a verification mail; enable with an email provider.
    changeEmail: { enabled: false },
    deleteUser: {
      enabled: true,
      // Admin accounts are managed by operators, not deleted from the app.
      beforeDelete: async (user) => {
        const role = (user as { role?: unknown }).role;
        if (typeof role === "string" && isAdminRole(role)) {
          throw new APIError("FORBIDDEN", {
            message: "Admin accounts can't be deleted here.",
            code: "ADMIN_DELETE_FORBIDDEN",
          });
        }
      },
    },
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7,
    updateAge: 60 * 60 * 24,
    // Off on purpose: with the cookie cache a revoked or signed-out session
    // stays valid on that device until the cache expires. One indexed
    // session lookup per authenticated request is cheap at our scale.
    cookieCache: { enabled: false },
  },
  account: {
    accountLinking: {
      // Pinned (Better Auth's current default): never attach Google to an
      // account whose email nobody proved, or a pre-registered password
      // account would capture the real owner's Google sign-in.
      requireLocalEmailVerified: true,
    },
  },
  rateLimit: {
    enabled: true,
    // Hashes the IP in each key before it is stored; see rate-limit-storage.ts.
    customStorage: authRateLimitStorage,
    window: 60,
    max: 60,
    customRules: {
      "/sign-in/email": { window: 60, max: 5 },
      "/sign-up/email": { window: 60 * 60, max: 3 },
      "/sign-in/social": { window: 60, max: 10 },
      // Each of these sends an email: keep them from being used to spam an inbox.
      "/request-password-reset": { window: 60 * 60, max: 3 },
      "/reset-password": { window: 60 * 15, max: 5 },
      "/send-verification-email": { window: 60 * 60, max: 3 },
    },
  },
  advanced: {
    database: { generateId: "uuid" },
    // Emails go out after the response, so a reset request answers in the
    // same time whether or not the address has an account (no enumeration).
    backgroundTasks: { handler: (task) => after(task) },
    useSecureCookies: env.NODE_ENV === "production",
    ipAddress: { ipAddressHeaders: ["x-forwarded-for", "x-real-ip"] },
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const localPart = user.email.split("@")[0] ?? "user";
          // Email sign-up must supply a valid, free handle; OAuth gets one generated.
          const username =
            typeof user.username === "string" && user.username.trim()
              ? await assertUsernameAvailable(user.username)
              : await generateUsername(user.name || localPart);
          return {
            data: {
              ...user,
              username,
              name: cleanName(user.name, username),
              bio: null,
              professionId: null,
              role: "user",
            },
          };
        },
      },
      update: {
        before: async (data, ctx) => {
          const userId = ctx?.context.session?.user.id;
          // Better Auth always passes `name` and `image`, as undefined when the
          // request didn't send them, so check values rather than keys.
          const patch: Record<string, unknown> = Object.fromEntries(
            Object.entries(data).filter(([, value]) => value !== undefined)
          );
          // Belt and braces: role is `input: false`, but never let an update carry it.
          delete patch.role;
          if ("username" in patch) {
            if (!userId) badRequest("Not signed in", "UNAUTHORIZED");
            patch.username = await assertUsernameAvailable(data.username, userId);
          }
          if ("name" in patch) {
            const parsed = displayNameSchema.safeParse(data.name ?? "");
            if (!parsed.success) badRequest(parsed.error.issues[0]?.message ?? "Invalid name", "INVALID_NAME");
            patch.name = parsed.data;
          }
          if ("bio" in patch) {
            const bio = typeof data.bio === "string" ? data.bio.trim() : "";
            if (bio.length > BIO_MAX) badRequest(`Bio must be at most ${BIO_MAX} characters`, "INVALID_BIO");
            patch.bio = bio || null;
          }
          if ("professionId" in patch) {
            const id = typeof data.professionId === "string" ? data.professionId : "";
            if (id && !(await activeProfessionExists(id).catch(() => false))) {
              badRequest("Choose a profession from the list", "INVALID_PROFESSION");
            }
            patch.professionId = id || null;
          }
          return { data: patch };
        },
      },
      delete: {
        after: async () => {
          // Their stories, comments and profile disappear from cached pages.
          revalidatePath("/u/[username]", "page");
          revalidatePath("/blog", "layout");
        },
      },
    },
  },
  plugins: [nextCookies()],
});

export type AuthSession = typeof auth.$Infer.Session;
