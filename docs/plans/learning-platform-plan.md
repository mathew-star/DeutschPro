# Plan: content in the database, learner profiles, streaks and progress

Status: **approved, in progress** (Phase 0 + 1a started 2026-12-15) · Written 2026-12-15 · Owner: Mathew

This plan covers three things you asked for, in the order they depend on each other:

1. Move the learning content that lives in TypeScript files into Postgres, with admin editing.
2. Give signed-in learners a profile that records what they do: progress, test history, reviews.
3. Add a daily streak and the habit features around it, so people come back.

Each phase ships on its own and leaves the app working.

---

## 1. What the codebase does today

### Already in the database

| Table | Holds |
|---|---|
| `professions`, `vocab_items` | Professions and their vocabulary (admin-editable) |
| `questions` | The level-test question bank (admin-editable) |
| `test_sessions` | Anonymous test runs and results, by `session_token` |
| `blog_posts`, `comments`, `blog_upvote_tokens` | Community stories |
| `result_feedback` | "Was this level right?" feedback |
| `user`, `session`, `account`, `verification` | Better Auth |
| `rate_limits`, `rate_limit` | Rate limiting |

### Learning content hard-coded in TypeScript (~6,500 lines)

| Content | File(s) | Size | Shown on |
|---|---|---|---|
| Grammar lessons (sections, tables, examples, 5 quiz questions each) | `lib/public/grammar.ts`, `lib/public/grammar-topics/{a1..c1}.ts` | 39 lessons | `/grammar`, `/grammar/[topic]` |
| Reading stories (text, translation, questions, key words) | `lib/public/reading/stories.ts` | 18 stories | `/reading/...` |
| Listening stories (dialogue, questions) | `lib/public/reading/listening-stories.ts` | 18 stories | `/listening/...` |
| B1 mock exam (texts, audio scripts, questions **with answer keys**, writing tasks) | `lib/public/exam/b1-mock-1.ts` | 1 exam, 4 sections | `/exam/...` |
| Say-it challenges (long work words, chain steps) | `lib/public/challenge.ts` | 26 | `/challenge/...` |
| Word of the day pool + daily quiz generator | `lib/public/daily.ts` | word list + rules | `/today` |
| A1–C1 roadmap (items per level, links to lessons) | `lib/public/roadmap.ts` | 5 levels | `/roadmap` |
| Basics: alphabet, numbers, weekdays, months, seasons, quiz | `lib/public/basics.ts` | reference data | `/basics` |
| About page / founders | `lib/public/about.ts` | copy | `/about` |

Stories repeat each profession's name and category instead of pointing at the `professions` row; only the slug ties them together.

### Learner state kept only in the browser (`localStorage`)

| What | Where | Lost when… |
|---|---|---|
| Daily progress and **streak** | `lib/public/daily.ts` (`deutschpro:daily`), read by `DailyStreakPill` | another phone, cleared browser, private tab |
| Roadmap checklist | `lib/public/roadmap.ts` (`wortschicht-roadmap-v1`) | same |
| Flashcard spaced repetition (Leitner boxes) | `lib/public/review-schedule.ts` | same |
| Mock exam section results | `lib/public/exam/results-store.ts` | same |
| In-progress test answers | `lib/stores/test-progress.ts` | fine: only needs to survive a refresh |
| Tutor chat history | `components/public/tutor-chat.tsx` | fine: private, short-lived |
| "Was this level right?" voted flag | `components/test/result-feedback.tsx` | fine |

`test_sessions` has **no `user_id`**, so a signed-in user's test results aren't linked to their account.

### Problems found while reviewing

1. **The mock exam sends its answer keys to the browser and scores there** (`ExamQuestion.answer`, `scoreSection` in a client component). That breaks the rule "correct answers never reach the client before submission". Anyone can read the answers in dev tools, and the score can't be trusted. Grammar, reading and daily quizzes do the same, which is acceptable for self-check practice but means **XP from them can't be trusted** (see §4.4).
2. The streak lives in one browser. A learner who switches phones loses it, which is the fastest way to lose them.
3. Adding a lesson or story needs a developer and a deploy (recent commits show content arriving as code PRs).
4. There is no record of what a learner did, so the product can't say "continue where you left off", show progress, or measure retention.

---

## 2. Decisions this plan makes (and one it needs from you)

### What moves to the database, and what stays in code

Move content when at least one of these is true: admins need to edit or grow it, its answers must stay on the server, or learner progress points at it.

| Content | Decision | Why |
|---|---|---|
| Grammar lessons + quizzes | **Move** | Grows over time, progress points at it |
| Reading / listening stories | **Move** | Grows per profession, progress points at it |
| Mock exams | **Move**, answer keys server-only | Fixes the answer leak; more mocks are coming |
| Say-it challenges | **Move** | Grows, has a daily pick |
| Daily word pool | **Move** (reuse `vocab_items` where possible) | Should draw from the real vocabulary |
| Roadmap items | **Move** | Progress points at it; items link to lessons |
| Basics (alphabet, numbers, months…) | **Keep in code** | Fixed reference data that doesn't change; the `germanNumber()` logic is code |
| About / founders, UI copy, tips | **Keep in code** | Page copy, not content |
| Achievement definitions, XP rules | **Keep in code** | They are rules (pure, tested functions), not content |

### Change to a product rule

`CLAUDE.md` §1 says accounts exist only for blog writing, comments and admin. This plan extends that: **an account also saves your learning progress across devices.** Tests, vocabulary and practice still never require sign-in. Anonymous learners keep local progress, and signing in imports it (§4.6). Update §1 and `AGENTS.md` when Phase 2 starts.

### Decided: all content is managed in the admin panel

(2026-12-15) Content lives only in the database. The seed script imports today's TypeScript files once; after each content type's switch is verified, its files are deleted. New lessons, stories, exams, challenges and roadmap items are written in `/admin`.

---

## 3. Phase 1: content into the database

### 3.1 Data model

All tables follow the existing conventions: uuid ids, explicit snake_case names, enums for closed sets, `created_at`/`updated_at`, indexes on every filter and sort column. Rich nested bodies (sections, tables, dialogue lines) go into **`jsonb` validated by a Zod schema on read and write**. These are always read and written as a whole and never queried by their inner fields, so separate tables would add joins for nothing.

New enums: `content_status` (`draft`, `published`, `archived`), `story_kind` (`reading`, `listening`), `exam_section` (`lesen`, `hoeren`, `sprachbausteine`, `schreiben`).

**`lessons`** (grammar)

| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| slug | text, unique | Same slugs as today, so URLs and SEO don't change |
| level | `cefr_level` | |
| title, question, summary | text | |
| body_json | jsonb | `GrammarSection[]` (Zod schema from today's types) |
| sort_order | int | |
| status | `content_status` | Public pages show `published` only |
| published_at, created_at, updated_at | timestamptz | |

Index: `(status, level, sort_order)`.

**`stories`** (reading and listening)

| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| kind | `story_kind` | |
| profession_id | uuid FK → professions | Replaces the copied name/category |
| slug | text | Unique per `(kind, profession_id, slug)` |
| level | `cefr_level` | |
| title, title_en | text | |
| body_json | jsonb | Reading: `{ text, textEn }`; listening: dialogue lines with speakers |
| key_words_json | jsonb | `KeyWord[]` |
| sort_order, status, timestamps | | |

Index: `(kind, profession_id, status, sort_order)`.

**`exercises`** (one bank for every practice quiz: lessons, stories, basics, exam)

| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| lesson_id / story_id / exam_part_id | uuid FKs, nullable | A check constraint enforces exactly one owner |
| prompt | text | |
| options_json | jsonb | `string[]` |
| correct_index | smallint | **Never selected by public queries**, same rule as `questions.correct_option` |
| explanation | text | |
| sort_order | int | |

Index on each owner FK + `sort_order`. One table (not one per owner) means one checking endpoint, one progress model and one admin editor.

**`mock_exams`** and **`exam_parts`**

| Table | Columns |
|---|---|
| `mock_exams` | id, slug unique, level, title, description, pass_rate, status, timestamps |
| `exam_parts` | id, mock_exam_id FK, section `exam_section`, sort_order, instructions, time_limit_sec, material_json (texts, audio scripts, ads; **no answers**), writing_task_json (for `schreiben`) |

Questions live in `exercises` with `exam_part_id`.

**`say_it_challenges`**: id, slug unique, word, translation, profession_id FK nullable, badge, steps_json, sentence_de, sentence_en, context, sort_order, status.

**`roadmap_items`**: id, level, sort_order, title, description, lesson_id FK nullable (link to the lesson that teaches it), href nullable (for non-lesson items), status.

**Daily word**: no new table. Add `daily_eligible boolean` and `article` (if missing) to `vocab_items`. The word of the day is a deterministic pick by day number from eligible items, the same idea as `wordOfTheDay()` today but over real vocabulary.

### 3.2 How the data flows

```
db/queries/content.ts      Drizzle reads (narrow selects, no correct_index)
lib/public/*-service.ts    Maps rows → DTOs, validates jsonb with Zod
app/** pages               Server Components, ISR (export const revalidate) as today
admin server actions       requireAdmin → Zod → write → revalidatePath(affected pages)
```

- Public pages stay **static** (ISR + `generateStaticParams` from the DB), exactly like `/vocabulary/[slug]` today. No `cookies()`/`headers()` on them.
- **Practice quizzes keep instant marking** (decided 2026-12-15): grammar, reading and listening quizzes mark each tap at once, which needs the answer in the browser; a server round-trip per tap would hurt on weak phone networks. These are self-checks, not tests. **XP is only awarded after the server re-checks** the finished answers (`POST /api/practice/check`, rate-limited, no sign-in needed), so XP stays trustworthy (§4.4).
- **Mock exam**: `POST /api/exam/submit` scores a section on the server and stores an `exam_attempts` row (§4.1). The client no longer has answer keys.

### 3.3 Migration steps (each one shippable)

1. Schema + `drizzle-kit generate`, reviewed SQL, additive only.
2. **Idempotent seed scripts** (`scripts/import-content.ts`, `onConflictDoUpdate` on slug) that read today's TS files. Run on a Neon branch first and diff the counts (39 lessons, 18 + 18 stories, 1 exam, 26 challenges).
3. Switch reads type by type: grammar → stories → challenges → roadmap → exam. Each switch is one PR; URLs, titles and JSON-LD must be byte-identical (check the sitemap and a few pages before and after).
4. Server-side answer checking for practice; server scoring for the exam.
5. Admin screens: Lessons, Stories, Exams, Challenges, Roadmap. Same pattern as Questions/Vocabulary (list, edit form with Zod, a JSON-section editor for bodies, a draft/publish toggle, preview).
6. Delete the TS content files (if the answer to the §2 question is "admin panel").

---

## 4. Phases 2–3: learner profile, activity and streaks

### 4.1 Data model

**`learning_events`**: the append-only record of everything a learner does. Streaks, XP, history and analytics all come from it.

| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| user_id | uuid FK → user, `on delete cascade` | |
| kind | enum `event_kind` | `test_completed`, `lesson_completed`, `practice_answered`, `story_completed`, `flashcards_reviewed`, `daily_completed`, `challenge_attempted`, `exam_section_completed`, `post_published` |
| ref_id | uuid, nullable | The lesson/story/test session/exercise it was about |
| xp | smallint | Awarded by the server only (§4.4) |
| local_day | date | The learner's calendar day in their timezone (§4.3) |
| meta_json | jsonb | Small: score, duration |
| created_at | timestamptz | |

Indexes: `(user_id, local_day)`, `(user_id, created_at desc)`, `(kind, created_at)` for analytics.

**`user_daily_activity`**: one row per learner per active day (a rollup, upserted with each event).

| Column | Notes |
|---|---|
| user_id, local_day | Composite PK |
| xp, events | Totals for the day |
| goal_met | true once XP ≥ the learner's daily goal |
| streak_freeze_used | true if a freeze covered this day |

**`user_stats`**: one row per learner, so the header pill and profile never scan history.

| Column | Notes |
|---|---|
| user_id | PK |
| current_streak, best_streak | days |
| last_goal_day | date |
| total_xp, week_xp, week_start | |
| streak_freezes | 0–2 available |
| estimated_level | latest CEFR from tests |

**`user_content_progress`**: one table for lessons, stories, roadmap items and challenges.

| Column | Notes |
|---|---|
| user_id, content_type, content_id | Composite PK; `content_type` enum `lesson`, `story`, `roadmap_item`, `challenge` |
| status | `started`, `completed` |
| best_score, attempts | |
| first_completed_at, last_activity_at | |

Index `(user_id, content_type, last_activity_at desc)` for "continue where you left off".

**`user_vocab_reviews`**: replaces `localStorage` spaced repetition.

| Column | Notes |
|---|---|
| user_id, vocab_item_id | Composite PK, both FKs cascade |
| box | 0–5 (same Leitner boxes as `review-schedule.ts`) |
| due_at, last_reviewed_at | Index `(user_id, due_at)` → "12 words due" |
| correct_count, wrong_count | |

**`exam_attempts`**: id, user_id nullable, session_token (anonymous ownership, like tests), mock_exam_id, section, answers_json, score, max_score, completed_at.

**Changes to existing tables**

| Table | Change |
|---|---|
| `test_sessions` | Add `user_id` nullable FK (`set null` on delete). Set it at start when signed in; **claim** anonymous sessions after sign-in from the result tokens stored on the device. Index `(user_id, completed_at desc)`. |
| `user` | Add `timezone` (IANA, default `Europe/Berlin`), `daily_goal_xp` (default 20), `target_level` (cefr), `target_date` (date; "B1 by June for my visa"), `public_stats` (bool, default false), `email_reminders` (bool, default false). |

**`user_achievements`**: user_id, achievement_id (text key from the catalog in code), earned_at; PK `(user_id, achievement_id)`.

### 4.2 Streak rules

- A day counts when the learner reaches their **daily goal** (default 20 XP, roughly the `/today` routine: word of the day, 5-question challenge, reviews). The goal is adjustable: 10 / 20 / 40.
- The streak is consecutive goal days in the learner's own timezone. Missing a day resets it unless a **streak freeze** covers it. Learners earn 1 freeze per 7-day streak, hold at most 2, and freezes are used automatically. This is forgiving on purpose: shift workers miss days.
- The logic is a **pure function** (`lib/learning/streak.ts`, unit-tested with injected dates), the same style as today's `currentStreak()` in `daily.ts`. It's updated in the same transaction as the event insert, using the Neon WebSocket driver (the one place that needs an interactive transaction).

### 4.3 Time zones

The "day" is the learner's local day. The client sends its IANA timezone once (stored on `user.timezone`), and the server computes `local_day` with `Intl.DateTimeFormat`. Never derive the day from UTC: a nurse in Berlin finishing at 00:30 must count toward the right day. Tests cover the DST change and midnight boundaries.

### 4.4 XP and trust

| Source | XP | Trusted because |
|---|---|---|
| Level test completed | 30 | Scored on the server |
| Mock exam section | 25 | Scored on the server (after Phase 1) |
| Practice question correct | 2 (cap 40/day) | Checked on the server (`/api/practice/check`) |
| Lesson / story completed (≥ 60%) | 10 | Server-checked answers |
| Flashcards reviewed | 1 per card (cap 30/day) | Client-reported, so capped |
| Daily routine complete | 10 bonus | Derived from the above |
| Story published (approved) | 20 | Moderation |

The server awards all XP; the client never sends an XP number. Caps make farming pointless. Leaderboards (Phase 4) only count server-verified XP.

### 4.5 API

| Endpoint | Purpose |
|---|---|
| `POST /api/me/events` | Record an event (`requireUser`, Zod, rate-limited); returns new stats and any new achievement |
| `GET /api/me/summary` | Streak, today's XP vs goal, due reviews, continue item (for the pill, `/today`, `/me`) |
| `GET /api/me/progress?type=lesson` | Completed ids, to show checkmarks on static list pages |
| `POST /api/me/reviews` | Batch-save flashcard grades |
| `POST /api/me/import` | One-time import of `localStorage` progress after sign-in (§4.6) |
| `POST /api/me/claim-tests` | Link anonymous test sessions by token |

Static public pages stay static: personal bits (checkmarks, streak) render in **small client components** that call these endpoints with TanStack Query, and render nothing for anonymous users.

### 4.6 Anonymous → signed in

Anonymous learners keep today's `localStorage` behaviour. On first sign-in, the client sends its local snapshot (daily days, roadmap ticks, review boxes, exam results, test tokens) to `/api/me/import`. The server validates it with Zod, merges (keeps the better value per item, takes streak days only from the last 60 days), and marks the account imported so it runs once. After that the server is the source of truth and local storage is only a cache.

A soft prompt offers the account where it adds value, never as a gate: after a test result ("Save this result and track your level"), at a 3-day local streak ("Don't lose your streak if you change phones").

### 4.7 Profile pages

**`/me`, the private learner home** (dynamic, signed-in; it becomes the **Today** tab for signed-in users):
- Streak, today's goal ring, freezes left
- "Continue": the last unfinished lesson or story
- Reviews due today → flashcards
- Level card: latest CEFR estimate, the trend over past tests (chart), target level and date with "on track / behind"
- A 12-week activity heatmap from `user_daily_activity`
- Recent activity list; achievements
- Settings link: daily goal, target, timezone, reminders, public stats

**`/u/[username]`, the public profile** (exists today, shows posts): adds level, streak, achievements and a heatmap **only if the learner turns on `public_stats`**. Off by default.

**`/account`**: add a "Learning" section for goal, target level/date, reminder email, public stats toggle, and **download my data** (JSON export).

### 4.8 Privacy (our users and servers are in the EU)

- Learning data is personal data under GDPR. Deleting the account deletes all of it (FK cascades; add an integration test).
- Data export from `/account` (GDPR Art. 20).
- Public stats and reminder emails are opt-in, off by default.
- No raw IPs anywhere (already the rule).

---

## 5. Phase 4: habit and engagement features

In order of value per effort:

1. **Streak reminder email**: one at 18:00 local time if today's goal isn't met and the streak is ≥ 3 days. Opt-in. Uses Resend (done) + a Vercel Cron job every hour that selects learners whose local time is 18:00. Includes a one-click unsubscribe link.
2. **Weekly recap email** (Sunday): XP, days active, words learned, the next lesson. Opt-in.
3. **Achievements** (catalog in code, awarded on events): first test, 3/7/30/100-day streak, first lesson, 100 words learned, a level up, first story published, the mock exam passed.
4. **Goal plan**: from target level + date, suggest weekly lessons ("4 lessons a week to reach B1 by June"). Uses the roadmap and the user's estimated level.
5. **Blog author emails**: "your story was approved / needs changes" (reuses Resend).
6. **Profession leaderboard (weekly, opt-in)**: "Top nurses this week", counting server-verified XP only, resetting weekly so new users can compete. Build it last, after seeing whether streaks move retention.
7. **PWA push notifications**: later; email covers reminders first and works on iOS without an installed app.

---

## 6. Phase 5: admin and measurement

- Admin content screens (from §3.3 step 5), plus a draft preview at the real URL.
- Learning analytics, all SQL aggregates over `learning_events` / `user_daily_activity`: daily/weekly active learners, D1/D7/D30 retention, streak length distribution, lesson completion and drop-off, the most-failed exercises (to fix bad questions).

**How we'll know it worked**: D7 retention of signed-in learners, share of weekly learners with a streak ≥ 7, test-taker → account conversion, and lessons completed per active learner. Record a baseline before Phase 2 ships.

---

## 7. Order of work

| Phase | Scope | Rough size | Depends on |
|---|---|---|---|
| 0 | Product-rule update in docs; `user.timezone` etc. columns; Zod schemas for every content type | S | — |
| 1a | Content schema + seed import + read switch: grammar, stories, challenges, roadmap | L | 0 |
| 1b | Mock exam to DB with server scoring (fixes the answer leak) + `/api/practice/check` | M | 1a |
| 2 | `learning_events`, `user_daily_activity`, `user_stats`, streak logic, event recording in existing flows, server-backed streak pill, local import | L | 1b |
| 3 | `user_content_progress`, `user_vocab_reviews`, `test_sessions.user_id` + claim, `/me` home, public stats, account learning settings, data export | L | 2 |
| 4 | Reminder + weekly emails (cron), achievements, goal plan, author emails | M | 3 |
| 5 | Admin content screens, learning analytics, leaderboard | L | 1a, 2 |

If only one thing can be done soon, do **1b**: it fixes a broken product rule and makes XP trustworthy.

## 8. Risks and how we handle them

| Risk | Mitigation |
|---|---|
| SEO loss when content moves | Same slugs, titles, meta and JSON-LD; pages stay static; compare the sitemap and sample pages before and after each switch |
| Public pages turn dynamic by accident | Personal data only in client leaves via `/api/me/*`; `pnpm build` output must still show `○`/`●` for content routes |
| Wrong streak day around midnight / DST | Pure streak function with injected dates and timezone tests |
| XP farming | Server-awarded XP only, daily caps, rate limits |
| Content import mismatch | Idempotent seed, run on a Neon branch, count and spot-check before production |
| Write latency from WSL/Neon in dev | Not a production concern (Vercel and Neon in the same region); keep event writes to one transaction |
| Scope creep | Each phase ships alone; Phase 4 items are independent and optional |
