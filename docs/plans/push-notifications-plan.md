# Push notifications (FCM): plan

Status: phases 0–1 built on `features/mathew` (2026-12-19); migration `20261219070035_push_devices` not yet applied. Phases 2–4 open.

Where the build differs from this plan, deliberately:
- **Streak at risk** is a wording of the one daily reminder (at the learner's chosen time), not a separate 20:00 send. That keeps the "one a day" rule simple; a later evening variant can come in phase 2 if data shows the morning nudge doesn't save streaks.
- **Reviews due** is folded into that reminder's text, as planned.
- **No `/api/push/opened` endpoint.** Taps open `/today?src=push`, which Vercel Analytics already counts.
- **No `topics` column yet.** It comes with the community notifications (phase 3).
- **Quiet hours** are enforced twice: the picker only offers 07:00–21:30 (DB check constraint), and the dispatcher refuses to send outside 07:00–22:00 local time.

## 1. The bet

People don't stop learning German because the content is bad. They stop because they forget to open the app. `/today` already gives a reason to come back every day (word of the day, 5-question challenge, reviews due, streak). What's missing is a **trigger**. Push gives us that trigger, but one badly timed or spammy notification gets the PWA's notifications turned off for good.

So the feature is **one smart daily nudge, at a time the learner chose, that is skipped when they've already practised**, plus a few account events that the learner actually cares about. No marketing blasts.

Success metrics: opt-in rate after the prompt (target > 30%), notification tap rate (> 8%), D7/D30 return rate of opted-in vs not, and unsubscribe rate (< 5%/month).

## 2. What we send (ranked by value)

| # | Notification | Who | When | Example |
|---|---|---|---|---|
| 1 | **Daily reminder** with the word of the day | Anyone opted in (anonymous OK) | Their chosen time, their timezone. **Skipped if they already practised today.** | **die Schicht** – the shift · Your 5 questions for today are ready (2 min). |
| 2 | **Streak at risk** (replaces #1 that day, not added) | Streak ≥ 3, not practised by evening | 20:00 local, or 2 h before midnight if their reminder is later | 🔥 Your 12-day streak ends at midnight. One minute keeps it. |
| 3 | **Reviews due** (variant of #1's body) | Has flashcard reviews due | Inside #1, never a separate push | 14 words are ready to review. Reviewing now keeps them in your head. |
| 4 | **Your story is live / was declined** | Signed-in blog authors | On moderation | Your story "Mein erster Nachtdienst" is published. |
| 5 | **New comment on your story** | Signed-in authors | On comment (batched, max 1/hour) | Ayşe commented on your story. |
| 6 | **Weekly recap** (phase 4, optional) | Opted in, practised ≥ 1 day that week | Sunday, their reminder time | This week: 5 days, 23 new words. Best week yet. |

**Hard rules**: max **one** learning notification per day per device. Nothing between 21:30 and 07:00 local. After **7 days** without practice we drop to one reminder a week, after **30 days** we stop and stay quiet (a clear signal beats nagging). Every notification opens a useful screen, never the homepage.

**Not doing**: test-result notifications (results are instant), "we miss you" guilt messages, admin broadcasts to everyone (phase 4 at the earliest, rate-limited and with an audit log).

## 3. UX

### When we ask (the permission prompt)

Never on first visit, never on page load. A browser "Block" is close to permanent, so we ask **only after a moment of value**, with our own soft prompt first and the browser prompt only after a tap.

1. **Main entry: after finishing today's practice** on `/today`. The completion card gets:
   > **Same time tomorrow?** We'll send one reminder a day with the new word. No spam, turn it off anytime.
   > `[Remind me at 19:00]`  `Change time`
   "Change time" opens a **bottom sheet** with chips: *Before work 06:30 · Lunch 12:30 · After work 18:00 · Evening 19:00 · Custom*. The default is the hour they practised today (rounded), since that's when they actually have time.
2. **Streak pill** (`daily-streak-pill.tsx`): tap opens a sheet showing the streak plus a reminder row.
3. **`/account` → "Notifications"** section, and a small "Reminder: 19:00 · Change" line on `/today` once on.
4. **Signed-in authors**: after submitting a story, "Get notified when it's published?" (just-in-time, high acceptance).

Never asked again for 14 days after "Not now", and never after the browser blocks it.

### Platform states the UI must handle

| State | What the user sees |
|---|---|
| Supported, not asked | The soft prompt above |
| **iPhone in Safari, not installed** | Web push on iOS only works in an installed PWA (iOS 16.4+). Show "Add WortSchicht to your Home Screen first" with the 2-step Share → Add to Home Screen illustration, not a button that silently fails. |
| Granted | "Reminder: 19:00 · Change · Turn off" |
| Denied by browser | Short how-to for re-enabling in browser/site settings. No button that does nothing. |
| Unsupported (old browser, `isSupported()` false) | Hide everything. |

### Tapping a notification

Opens `/today?src=push` (focuses an existing tab if open, otherwise opens one). Community notifications open the story. Streak-at-risk opens `/today` straight to the challenge. In the installed PWA it already runs in focused mode, so no chrome noise.

## 4. Architecture

### Building blocks

```
Browser (opt-in)                         Server                                FCM
─────────────────                        ──────                                ───
dynamic import firebase/messaging  ──►  POST /api/push/devices  (register)
register(messaging,{vapidKey,          ──►  push_devices row (+ device secret)
  serviceWorkerRegistration: /sw.js})
onRegistered(fid) ─────────────────┘
daily-hub completion  ─────────────────► POST /api/push/devices/status
                                         (practised today, streak, due count)
                                         → recompute next_send_at

                                         Cron every 15 min ──► /api/cron/push
                                         SELECT … WHERE next_send_at <= now()   ──► HTTP v1 send
                                         compose message (pure)                     (OAuth, service account)
public/sw.js  ◄───────────────────────────────────────────────────────────────── push event
  showNotification / notificationclick
```

### Decisions

- **Keep one service worker.** Pass our existing `/sw.js` registration to `register(messaging, { serviceWorkerRegistration })` and handle `push` + `notificationclick` ourselves in `public/sw.js`. No second `firebase-messaging-sw.js`, no Firebase SDK in the SW, no `importScripts` from gstatic (CSP stays tight). We send data messages and render the notification ourselves, so copy and actions are under our control.
- **FID (`register`/`onRegistered`)**, the Firebase 13 API you pasted, not the legacy `getToken`. Handle `onUnregistered` by deleting the row.
- **Load Firebase only on opt-in.** `firebase/app` + `firebase/messaging` are dynamically imported when the user taps "Remind me", and on later visits only if they're subscribed (to refresh the FID). Zero added JS on landing/vocabulary pages.
- **Drop `getAnalytics()`.** Google Analytics sets cookies; our privacy page promises no tracking cookies, and in Germany (TTDSG/GDPR) that requires a consent banner. We already have cookieless Vercel Web Analytics. Measure push with our own `?src=push` + tap counts.
- **No sign-in required** (product rule). A device is anonymous and identified by its FID. On subscribe the server returns a random `deviceSecret` (stored hashed); the client keeps it in localStorage and must send it to change or delete the device. That stops anyone who learns an FID from changing someone else's settings. When signed in, the device is also linked to `user_id`, so community events reach all their devices.
- **The server only needs a tiny status snapshot**, not the learner's local progress: `lastPracticeDay`, `streak`, `dueCount`. The client sends it when practice is done and on each visit to `/today`. If `features/daily-streak` is merged first, signed-in users' streak comes from the DB instead.
- **`next_send_at` is precomputed** (pure function of tz + reminder time + last practice + backoff state). The cron is then one indexed query, `WHERE next_send_at <= now() ORDER BY next_send_at LIMIT 500`, and after sending it writes the next value. No scanning every device every tick.
- **Sending: FCM HTTP v1** with a **service account** (OAuth2 JWT signed with `node:crypto`, token cached ~55 min, about 40 lines: no `firebase-admin`, which is large and only needed for this one call). Send with limited concurrency (≈20). `UNREGISTERED`/404 → delete device; 429/5xx → retry next tick with backoff; 3 consecutive failures → disable.
- **Idempotent cron**: claim rows with `UPDATE … SET next_send_at = <next> … RETURNING` before sending, so an overlapping run can't double-send.

### Data (new `db/schema/push.ts`, additive migration)

`push_devices`
- `id uuid pk`, `fid text unique not null`, `secret_hash text not null`
- `user_id text null → user.id on delete set null` (index)
- `timezone text not null` (validated IANA), `reminder_minute smallint` (0–1439, check)
- `topics` (enum array or booleans: `daily`, `community`)
- `last_practice_day date`, `streak smallint`, `due_count smallint`
- `next_send_at timestamptz` (**partial index where not null**), `last_sent_at`, `last_opened_at`, `failure_count smallint`, `paused_at`
- `created_at`, `updated_at`

Account deletion removes linked devices (`/account` delete flow).

### Routes and modules

| Path | Purpose |
|---|---|
| `app/api/push/devices/route.ts` | `POST` register (fid, tz, minute, topics) → `{ deviceId, deviceSecret }`; `PATCH` settings; `DELETE` unsubscribe. Zod-validated, rate-limited, secret-checked. |
| `app/api/push/devices/status/route.ts` | `POST` status snapshot. Rate-limited. |
| `app/api/push/opened/route.ts` | `POST` from the SW on `notificationclick` (`last_opened_at`, metric). |
| `app/api/cron/push/route.ts` | Guarded by `CRON_SECRET` bearer. Claims due devices, composes, sends. |
| `lib/push/schedule.ts` | **Pure**: `nextSendAt(device, now)`: timezone, quiet hours, streak-at-risk, 7/30-day backoff, DST. |
| `lib/push/compose.ts` | **Pure**: picks variant + copy from device state + word of the day. |
| `lib/push/fcm.ts` | `server-only`: OAuth token + HTTP v1 send, typed result per device. |
| `lib/push/client.ts` | Client: support detection (incl. iOS-not-installed), lazy Firebase, register/unregister. |
| `db/queries/push.ts` | Drizzle queries only. |
| `components/push/reminder-prompt.tsx`, `reminder-sheet.tsx`, `notification-settings.tsx` | UI leaves (`"use client"`), reuse `Sheet side="bottom"` and existing tokens. |
| Blog moderation action | After approve/reject, `after(() => notifyAuthor(...))` so the admin action never waits on FCM. |

### Config / env (add to `lib/env.ts`, `.env.example`, README)

- `NEXT_PUBLIC_FIREBASE_API_KEY`, `…_PROJECT_ID`, `…_APP_ID`, `…_MESSAGING_SENDER_ID` (public by design)
- `NEXT_PUBLIC_FCM_VAPID_KEY`: the **public** half of the web push key pair. Today it's in `FCM_KEY_PAIR`; rename it. If that variable holds the private key, it must stay server-only.
- `FIREBASE_SERVICE_ACCOUNT` (JSON or `client_email` + `private_key`): **secret**, required to send. Not set up yet.
- `CRON_SECRET`
- CSP `connect-src`: add `https://firebaseinstallations.googleapis.com https://fcmregistrations.googleapis.com`.
- Google Cloud console: restrict the web API key to our domains and the Installations/FCM APIs.

### Scheduling host (decision needed)

Reminders at the user's own time need a cron **every 15 min**. Vercel Hobby only allows once a day. Options: Vercel Pro cron (simplest), or a free external pinger (GitHub Actions schedule / cron-job.org / Upstash QStash) calling `/api/cron/push` with the secret.

## 5. Phases

**Phase 0 (setup, ~0.5 day):** service account + env, rename VAPID var, remove `getAnalytics`, choose cron host, CSP, privacy page section (what we store, how to turn off).

**Phase 1 (MVP: daily reminder, ~3 days):** schema + migration, device routes, SW `push`/`notificationclick`, `schedule.ts` + `compose.ts` with tests, FCM sender, cron, completion-card prompt + time sheet, iOS install guidance, settings line on `/today`.

**Phase 2 (smarter + accounts, ~2 days):** streak-at-risk variant, reviews-due body, 7/30-day backoff, `/account` notification settings, link device to user on sign-in. Ideally after `features/daily-streak` is merged, so streak and word of the day come from the DB sets.

**Phase 3 (community, ~1.5 days):** post approved/declined, comment on your story (batched), "notify me when published" prompt.

**Phase 4 (measure, optional):** admin stats card (opted-in devices, sends, tap rate, unsubscribes), weekly recap.

## 6. Testing

- Vitest (pure): `nextSendAt` across timezones, **DST switch days** (Europe/Berlin last Sunday in March/October), quiet hours, already practised, backoff thresholds; `compose` variant selection; Zod schemas.
- Route handlers: wrong secret → 403, rate limit → 429, bad tz → 400, duplicate register is idempotent.
- Cron: overlapping runs don't double-send; `UNREGISTERED` deletes the device.
- Manual: Android Chrome (browser + installed), desktop Chrome/Firefox, iOS installed PWA, iOS Safari not installed (guidance shown), permission denied path, 360px and 1280px.

## 7. Risks

- **Permission burn**: mitigated by the value-moment soft prompt and the 14-day cool-down.
- **iOS reach**: only installed-PWA users get push. The install guidance doubles as an install funnel.
- **Clock/timezone bugs** send at 3 a.m.: pure, tested scheduler plus the quiet-hours guard at send time as a second check.
- **Abuse of anonymous endpoints**: rate limits + device secret + FID format validation.
- **Content source**: the word of the day is still a TS list on `main` (`lib/public/daily.ts`); `features/daily-streak` moves it to DB snapshots. The composer should take the word as input so it works with either.
