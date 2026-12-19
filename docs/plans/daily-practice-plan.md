# Plan: Daily practice ("Today") on the server, with streaks for signed-in learners

Status: **built** (2026-12-16) · Owner: Mathew · Extends Phase 2 of `learning-platform-plan.md`

## 1. Why

`/today` worked entirely in the browser: a hard-coded list of 64 words, quiz questions generated from the date, and a streak in `localStorage`. That caused four problems:

1. **The streak is lost** when a learner changes phone, clears the browser or uses a private tab. That's the fastest way to lose a learner.
2. **Admins can't add or schedule content.** New words need a deploy.
3. **Everyone gets the same nursing/kitchen mix**, even though we know most learners' profession.
4. **Answers are in the browser**, so a score can't be trusted.

Goal: the daily routine becomes the main reason to create an account (streak saved everywhere, words for your job, a year of activity on your profile), while the challenge stays free to play without one.

## 2. Product decisions

| Question | Decision |
|---|---|
| Who can play? | Everyone. The word and the 5 questions never need an account (product rule §1). |
| What needs an account? | Saving the streak across devices, the activity calendar, daily words for **your profession**, and score history. |
| Anonymous learners | Get the **General** set. Their streak still lives in the browser, with a clear prompt: "Your 6-day streak is only saved on this phone. Create a free account to keep it." |
| Signing in after playing | The local streak (last 60 days) and today's local score are imported **once** per account, so nobody loses a streak by signing up. |
| Signed in, no profession | A picker card at the top of `/today` ("Get daily words for your job"); it saves to the same `user.profession_id` as the account page. |
| What counts as a streak day | Finishing the 5-question challenge (any score), in the learner's own timezone. Same rule as before, so imported streaks mean the same thing. |
| Which day is "today" | The learner's local calendar day, computed **on the server** from the browser's IANA timezone (validated). The client never sends a date. |
| Same set for everyone? | Yes, per track and day: all nurses get the same nurse set, all anonymous visitors the same General set. Scores stay comparable and shareable. |
| Activity calendar | GitHub-style, Monday-first, 4 intensity levels from daily XP. Shown on `/today` (this week) and on the profile (the year). **Private by default**; the owner can make it public on their profile (GDPR: privacy by default). |

### Daily XP (drives calendar intensity only)

| Step | XP |
|---|---|
| Word of the day "I learned it" | 5 |
| Flashcard reviews opened | 5 |
| Challenge finished | 10 + 2 per correct answer (max 20) |

Max 30 a day. Levels: 1–9 → 1, 10–19 → 2, 20–29 → 3, 30 → 4. XP is computed by Postgres (generated column), never sent by the client.

## 3. Content: where each day's set comes from

A **track** is either General (`profession_id IS NULL`) or one profession. Each track gets one **daily set** per day: one word of the day plus 5 questions.

### Sources, mixed automatically

| Source | What | Volume today |
|---|---|---|
| Vocabulary (`vocab_items`) | Nouns with an article (`der/die/das …`) and an example sentence: word of the day, *der/die/das?* questions, *what does it mean?* questions | ~450 per profession, ~360 general |
| Lesson exercises (`exercises` of published A1–B1 lessons) | 1 grammar question a day, with a "Read more" link to the lesson | 195 |
| **Daily question bank** (`daily_questions`, new, admin-written) | Workplace situations, phrases, grammar; per track or General; optional **"show on date"** | grows in admin |

Default mix of 5: up to **2 admin questions** (profession ones first, then General), **1 grammar**, **1 meaning**, the rest **articles**. If a source runs short, the others fill the gap. Admin questions pinned to a date always appear that day and only that day.

A profession track with fewer than 20 eligible nouns also draws from General vocabulary.

### How we make sure nothing repeats tomorrow

Each set stores the **item keys** it used (`w:<vocab id>` for the word of the day, `v:<vocab id>` for vocab questions, `q:<id>` for admin questions, `g:<exercise id>` for grammar). When a set is built, every candidate gets a **distance**: the number of days to the nearest set (past *or* future, ±90 days) on the same track that used it; never used = ∞. We pick the candidates with the largest distance (least recently used), breaking ties at random.

Consequences, all unit-tested:
- Nothing is reused while unused candidates exist. With ~450 nouns, the word of the day doesn't repeat for over a year.
- An item never appears on two days in a row as long as the pool has at least twice as many items as a day needs.
- Small admin pools rotate evenly (10 questions at 2 a day → each comes back every 5 days, never sooner).
- Because future sets count too, pre-generating next week and then filling a gap can't create a repeat.

### Sets are snapshots

A set is created the first time anyone asks for that track and day (no cron needed), with `INSERT … ON CONFLICT DO NOTHING` so two requests at midnight agree on one set. The set stores a **copy** of the word and questions (prompt, options, answer, explanation). Editing or deleting a bank question or a word later never changes a day that people are already playing, and old scores stay meaningful.

Admins can **prepare** the next 14 days, **reshuffle** a day or **swap its word**, but only for today or later and only while no signed-in learner has played it.

## 4. Data model (migration `daily_practice`, additive only)

**`daily_questions`**: id, profession_id (FK, cascade; NULL = General), kind (`vocabulary | grammar | situation`), level (cefr, optional), prompt, hint, options_json (2–4 strings), correct_index (check: `< jsonb_array_length(options_json)`), explanation, scheduled_for (date, optional), is_active, timestamps. Indexes: `(profession_id, is_active)`, partial `(scheduled_for)`.

**`daily_sets`**: id, day (date), profession_id (FK, cascade), word_json, questions_json (snapshot incl. answers, never sent before answering), item_keys text[], source (`auto | admin`), timestamps. Unique `(profession_id, day) NULLS NOT DISTINCT`, which also serves the range queries.

**`user_daily_activity`**: one row per learner per day. PK `(user_id, day)`; set_id (FK, set null), answers smallint[] (choice per question, NULL = not answered), score, total, word_learned, reviewed, xp (**generated**), source (`live | import`), completed_at, timestamps. Index `(day)` for admin analytics. Cascades with the user (GDPR delete).

**`user`**: `show_activity boolean default false`, `daily_imported_at timestamptz`.

## 5. Server

```
app/api/daily/route.ts         GET  today's set (+ my progress and streak when signed in)
app/api/daily/answer/route.ts  POST check one answer; records it when signed in (first answer wins)
app/api/daily/step/route.ts    POST "word" | "review" (signed in)
app/api/daily/import/route.ts  POST one-time local streak import (signed in)
app/api/daily/me/route.ts      GET  streak + 53 weeks of activity (pill, calendar)
lib/daily/day.ts               pure: timezone → local day, day arithmetic
lib/daily/compose.ts           pure: build a set from candidates + usage (injected RNG)
lib/daily/streak.ts            pure: streak summary, heatmap weeks, XP levels
lib/daily/schemas.ts           Zod: snapshots, request bodies (shared with the client)
lib/daily/daily-service.ts     orchestration (server-only)
db/queries/daily.ts            Drizzle queries only
```

**Answer checking.** Every tap is checked on the server (`POST /api/daily/answer`), which returns right/wrong, the answer and the explanation. Answers never reach the browser before the learner commits. For signed-in learners the choice is stored with `answers[i] = choice WHERE answers[i] IS NULL`, so the first answer counts and replays never change the score. When the last answer lands, the score is written once (`WHERE score IS NULL`).

**Midnight.** A learner who started before midnight may finish yesterday's set after midnight; it counts for the day it started. Starting a set for a day that has ended is refused.

**Rate limits** (per IP, or per user when signed in): read 60/min, answer 60/min, step 20/min, import 3/hour.

**Caching.** `/today` stays a static page (ISR for the profession list). All personal and daily data comes from the API with `Cache-Control: private, no-store`. The header pill and calendar share one TanStack Query (`["daily","me"]`, 5-minute stale time).

## 6. UI

**`/today`, signed in**: streak card (flame + count + best, the 3-step goal ring and a Monday–Sunday strip of this week), a "Daily set for: Nurse · Change" chip (bottom sheet picker on phones), word of the day, challenge, reviews, and a link to the full year on the profile.

**`/today`, anonymous**: the same three steps on the General set, plus a sign-up card that names what they'd keep ("your 6-day streak", "words for your job", "your year of practice"), and a prompt under the score. Never a gate.

**Profile (`/u/[username]`)**: an Activity section with the GitHub-style calendar (16 weeks on phones, 26 on small tablets, 53 on desktop, newest on the right), current and best streak, active days. The owner sees it with a "Show on my public profile" switch; visitors see it only when it's on.

**Header pill**: server streak when signed in, local streak otherwise.

**Admin `/admin/daily`**: track picker (General + professions) with pool health (eligible words, admin questions, grammar questions, days until anything repeats); **Schedule** tab (7 days back, 14 ahead: word, questions with their source, plays; prepare / reshuffle / swap word); **Question bank** tab (search, create, edit, deactivate, delete, show-on-date).

## 7. Not in this change (follow-ups)

- Streak freezes (1 per 7-day streak, max 2), useful for shift workers.
- 18:00 streak reminder email and weekly recap (needs a cron and an opt-in).
- Achievements and a weekly profession leaderboard.
- Moving flashcard reviews to the server (`user_vocab_reviews`); reviews stay local for now and only the "reviewed" step is recorded.
- Anonymous scores aren't recorded, so a determined person could look up answers in a private tab first. Stakes are low (no leaderboard yet); revisit before adding one.

## 8. How we'll know it works

Baseline before release, then weekly: share of `/today` visitors who sign up from the daily prompts, D7 retention of signed-in learners, share of weekly learners with a streak ≥ 7, and completion rate of the challenge per track.
