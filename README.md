# DeutschPro

German tests, trade vocabulary and a community blog for people moving to Germany to work.
Next.js 16 (App Router) · Neon Postgres · Drizzle ORM · Better Auth · Tailwind v4.

## Setup

```bash
pnpm install
cp .env.example .env        # fill in the values (see comments in the file)
pnpm db:migrate             # apply db/migrations to Neon (direct URL)
pnpm seed:admin             # create/reset the admin from ADMIN_SEED_* (idempotent)
pnpm dev
```

## Mobile app and offline behavior

On HTTPS, the site can be installed from the browser menu. The manifest and icons are served by Next.js; `public/sw.js` is registered in production. Previously visited public landing, test setup, vocabulary, and published blog pages may reopen offline. Test sessions, scoring, account, admin, and API requests always require a connection and are never cached. If a page is unavailable, the service worker shows `public/offline.html`.

To verify a deployment, open it on a phone, install it, revisit a public page, then switch to airplane mode. Check that the offline screen appears for a page you have not visited and that test submission waits for a connection.

> **WSL / IPv6-less networks:** `lib/net-defaults.ts` (applied in `db/client.ts` and the scripts) prefers IPv4
> and widens Node's connect timeout, which fixes intermittent `fetch failed` / `ETIMEDOUT` errors from Neon.

## Commands

| Command | What it does |
|---|---|
| `pnpm dev` / `pnpm build` / `pnpm start` | Next.js |
| `pnpm lint` · `pnpm exec tsc --noEmit` · `pnpm test` | Quality gates (Vitest unit tests in `tests/`) |
| `pnpm db:generate` | Generate a migration from `db/schema/*` changes (review the SQL!) |
| `pnpm db:migrate` | Apply migrations using `DATABASE_URL_UNPOOLED` |
| `pnpm db:studio` | Inspect the database |
| `pnpm seed:admin` | Create the admin user or reset its password (signs out its existing sessions). It refuses to promote an existing non-admin account unless `ADMIN_SEED_PROMOTE_EXISTING=1` |
| `pnpm import:general-vocab` | Import `general_vocab.json` (skips existing words) |
| `pnpm migrate:supabase [--dry-run] [--table=name]` | One-time copy of legacy Supabase data → Neon |

## Architecture

```
db/schema/*        Drizzle tables (single source of truth) · db/migrations (drizzle-kit)
db/queries/*       Repositories: Drizzle queries only, narrow selects, bounded lists
lib/**             Services: business rules (scoring, sampling, moderation), mapping to DTOs
lib/auth/*         Better Auth instance, client, session helpers (requireUser/requireAdmin)
lib/security/*     Rate limiting, client-IP hashing, safe redirects, JSON-LD escaping
app/**             Routes, route handlers and server actions — thin; parse → authorize → call service
```

### Auth & authorization

- **App users**: `/signup` (display name, unique @username, email, password ≥10) → `/login` → `/account` (edit profile, change password, see/sign out devices, delete account). Public profiles live at `/u/[username]`; blog posts and comments show the author's name, linked to their profile.
- **Admins** sign in at the separate `/admin/login`. It refuses non-admin accounts before issuing a session.
- Sessions are checked against the database on every request (cookie cache off), so sign-out, device revocation and password changes take effect immediately.

- Better Auth (email + password; Google when `GOOGLE_CLIENT_*` is set). Tables: `user`, `session`, `account`, `verification`, `rate_limit`.
- **Google sign-in setup**: in Google Cloud Console → Credentials → your OAuth client (type "Web application"), add one **Authorized redirect URI** per environment: `<BETTER_AUTH_URL>/api/auth/callback/google` (e.g. `http://localhost:3000/api/auth/callback/google` and `https://<your-domain>/api/auth/callback/google`). Put the ID and secret in `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`; the button appears only when both are set.
  - Google never links to an account whose email nobody verified, so someone who signed up with a password signs in with the password (the login page says so).
  - **Admin accounts can't use Google** (`user.validateUserInfo` in `lib/auth/index.ts`): admins only get a session through `/admin/login`.
- `user.role` (`user | moderator | editor | admin | super_admin`) can't be set through sign-up; only `pnpm seed:admin` or trusted server code changes it.
- Postgres RLS no longer exists, so **authorization lives in server code**:
  - `proxy.ts` only redirects visitors without a session cookie (it's an optimization, not a security check).
  - `app/admin/(protected)/layout.tsx` checks the admin role.
  - **Every admin server action** (`lib/admin/services/actions.ts`) calls `requireAdmin()` and Zod-validates its input. This is the real boundary.
  - Blog writes enforce ownership in SQL `WHERE` clauses (`db/queries/blog.ts`).
- Passwords migrated from Supabase are bcrypt hashes. `lib/auth/password.ts` verifies bcrypt as well as Better Auth's scrypt, so existing users keep their passwords.

### Abuse protection

- Postgres-backed fixed-window rate limits (`lib/security/rate-limit.ts`, limits in `RATE_LIMITS`) on test start/submit, upvote, view, blog post/edit, comments and admin sign-in. Better Auth rate-limits its own `/api/auth/*` endpoints.
- IPs are stored only as an HMAC (`IP_HASH_SALT`). Anonymous upvotes use a server-signed `httpOnly` cookie, and the database stores only an HMAC of the voter id.
- Security headers (CSP, `frame-ancestors 'none'`, `nosniff`, HSTS, …) are set in `next.config.ts`. JSON bodies are size-capped.
- The anonymous tutor uses Groq only for German practice. It accepts same-origin JSON, validates each message, signs conversation history, and applies separate per-IP burst (5/minute) and hourly (30/hour) limits. Tutor traffic fails closed if the limiter is unavailable. Groq calls have a 12-second timeout, no automatic retries, and a bounded plain-text reply. The browser keeps the chat in `sessionStorage` for the current tab; messages are sent to Groq and are not written to the application database.

## CSV import (admin)

**Admin → Questions / Vocabulary → Import CSV.** Download the template from the dialog. Uploading only *previews*: rows are validated and checked for duplicates, and nothing is saved. **Import** then inserts everything in one statement, and it's refused if any row has an error.

- `profession` column: a profession **slug** (e.g. `nurse`). Blank, `general` or `none` means general.
- Questions: `correct_option` is A–D (0–3 also accepted), `cefr_level` A1–C2, `skill_tag` grammar/vocabulary/reading/comprehension. Optional: `explanation`, `difficulty_score` (default 5), `is_active` (default true).
- Vocabulary: `word_de`, `word_en` are required. Optional: `sentence_de`, `sentence_en`, `pronunciation_ipa` (slashes are stripped), `category_tag` (default other), `image_url` (http/https only), `is_active`.
- Duplicates (same question text / German word, ignoring case and spacing, in the same scope) are skipped, both within the file and against the database. New vocabulary is appended to the end of each list.
- Limits: 1,000 rows and 900 KB per file. Save from Excel as "CSV UTF-8" so umlauts survive.

Code: `lib/csv/parse.ts` (parser), `lib/admin/import/*` (pure validators, unit-tested), `importQuestionsCsv` / `importVocabCsv` in `lib/admin/services/admin-service.ts`.

## Supabase → Neon cutover runbook

1. Add `SUPABASE_DB_URL` to `.env`. Use the **Session pooler** string (`postgres.<ref>@aws-…pooler.supabase.com:5432`), not the direct `db.<ref>.supabase.co` host, which is IPv6-only and unreachable from many networks.
2. `pnpm migrate:supabase --dry-run` and check the row counts.
3. Pause admin edits and blog writing on the old app.
4. `pnpm migrate:supabase`. It upserts every table, preserves IDs and timestamps, then prints a source → target verification table and exits non-zero on any mismatch.
   - Run it **before** `pnpm seed:admin`. If an email already exists in Neon under a different id, that user is skipped and reported.
5. Deploy the Neon build. Re-run `pnpm migrate:supabase` to pick up anything written in between (it's idempotent).
6. Keep the Supabase project untouched as a rollback until you've signed off. The old SQL migrations are archived in `supabase/_archive/`.

## Email (Resend)

Set `RESEND_API_KEY` and `EMAIL_FROM` (an address on a domain verified in Resend, e.g. `WortSchicht <no-reply@wortschicht.com>`). Without the key, email features stay off and the app works as before.

- **Password reset**: "Forgot password?" on `/login` → `/forgot-password` → emailed link (valid 1 hour, single use) → `/reset-password`. A reset signs the account out on every device. The request answers the same way whether or not the email has an account.
- **Email verification**: a link is sent on sign-up and from `/account` (valid 24 hours). It isn't required to sign in, so accounts created before email existed keep working. A verified email also lets Google sign-in link to a password account.
- Emails are sent after the response (`advanced.backgroundTasks` → Next `after()`), so response timing doesn't reveal which emails are registered. Rate limits: 3 reset requests and 3 verification emails per hour, 5 reset attempts per 15 minutes.
- Code: `lib/email/templates.ts` (pure, tested), `lib/email/send.ts` (Resend client), wired in `lib/auth/index.ts`.
- In development without `EMAIL_FROM`, mail goes from `onboarding@resend.dev`, which Resend delivers **only to the email of your Resend account**.

## Daily reminders (push notifications)

One opt-in reminder a day on `/today`, sent through Firebase Cloud Messaging (web push). Plan and reasoning: `docs/plans/push-notifications-plan.md`.

- **Env**: `NEXT_PUBLIC_FCM_VAPID_KEY` (public), `FIREBASE_CLIENT_EMAIL` + `FIREBASE_PRIVATE_KEY` (service account, secret), `CRON_SECRET`. Without the service account nothing is sent and `/api/cron/push` answers 503.
- **Scheduler**: cron-job.org calls `POST https://<site>/api/cron/push` every 15 minutes (minutes 0, 15, 30, 45) with the header `Authorization: Bearer <CRON_SECRET>`. Vercel Hobby crons only run once a day, which is why it's external. The cron-job.org API key isn't needed by the app; keep it out of `.env`.
- **How it works**: the browser registers with FCM (`register()` / Firebase Installation ID) through the existing `public/sw.js`, which also renders the push and handles the tap. Firebase is imported only when a learner turns reminders on. A device is anonymous (FID + a secret kept in localStorage, only its hash in `push_devices`); it reports its practice status from `/today`. The dispatcher claims due rows (`next_send_at`, `FOR UPDATE SKIP LOCKED`), skips days already practised (also on the linked account), never sends outside 07:00–21:30 local time, and deletes devices FCM reports as unregistered.
- **Back-off**: daily for 7 idle days, then weekly, then stop after 30. A visit to `/today` restarts it.
- **Local testing**: the service worker is only registered in production builds, so use `pnpm build && pnpm start` on `localhost`. Trigger a run with `curl -X POST -H "Authorization: Bearer $CRON_SECRET" localhost:3000/api/cron/push`.
- Code: `lib/push/schedule.ts` and `lib/push/compose.ts` (pure, tested), `lib/push/fcm.ts` (HTTP v1 sender), `lib/push/push-service.ts`, `lib/push/client.ts`, `components/push/daily-reminder.tsx`.

## Not yet implemented

- Email: changing email address, and notices when a story is approved or rejected. (Password reset and verification are done, see "Email".)
- File uploads for profession icons and vocab images (URLs only for now).
- Playwright end-to-end tests.


## Frontend UI regression checks

With a local development server already running on port 3000:

```bash
pnpm exec playwright install chromium
pnpm test:e2e   # responsive public screens, navigation, tutor and test setup
pnpm test:ui    # local UI fixtures with mocked API requests
```

Checks cover 320, 360, 390, 768 and 1280px widths. Set `PLAYWRIGHT_BASE_URL` for another server or `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to reuse an installed Chromium. `test:ui` only accepts a local server; it temporarily creates `app/ui-fixtures` and removes it on completion. Do not run a build at the same time. Browser reports are written to `playwright-report/`.

These checks exercise frontend rendering and interactions. The UI fixtures do not make database writes or change backend behavior.
