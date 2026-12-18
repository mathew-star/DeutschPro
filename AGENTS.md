# AGENTS.md — DeutschPro

Instructions for any AI coding agent working in this repository. Act like a **senior full-stack engineer**: read first, change the minimum, verify, report honestly.

> The full handbook is in `CLAUDE.md`. This file is the condensed, tool-agnostic version. If they disagree, `CLAUDE.md` wins.

## Product in one paragraph

DeutschPro is a German-language platform for people moving to Germany **to work** (nurses, electricians, mechanics, drivers…). Pillars: **general CEFR test**, **profession test**, **SEO vocabulary library** (`/vocabulary/[slug]`, statically generated), **moderated community blog**, plus an **admin panel** (`/admin`). Growth is SEO + shareable result cards, so public pages must be fast and crawlable.

## Hard product rules

1. **No sign-in for tests or vocabulary.** Test sessions are anonymous (UUID `session_token`). Accounts are for blog writing/commenting, admin, and optionally saving learning progress across devices.
2. **Correct answers and explanations never reach the client before submit.** Scoring is server-side only, and CEFR is a weighted estimate, not raw percent.
3. Blog posts are `pending → approved/rejected (→ featured)`. Never publish unmoderated content.
4. Groq AI runs **once, after scoring**, with a timeout, validated output, a deterministic fallback, and a DB cache keyed by result-pattern hash. It must never block the results page.
5. Reuse the **"Prüfprotokoll" Bauhaus design system** (`lib/design/tokens.ts`, `components/ui/*`). No one-off styling.
6. **Mobile-first and app-like.** Most users are on phones (often as an installed PWA). Every screen is designed for a 360px phone first and must feel like a native app, then enhanced for desktop.
7. **Content is managed in the admin panel.** Lessons, stories, exams, challenges and roadmap live in the database; never add learning content as TypeScript files (plan: `docs/plans/learning-platform-plan.md`).

## Stack

Next.js 16 (App Router, Turbopack, `proxy.ts`) · React 19.2 · TypeScript strict · Tailwind v4 · shadcn/ui + Radix · **Neon Postgres + Drizzle ORM/drizzle-kit** · Zod · react-hook-form · TanStack Query v5 (client interactive data only) · Zustand (ephemeral UI state only) · Groq SDK · recharts · @dnd-kit · react-markdown + remark-gfm · `motion` (the one animation lib) · sonner · **pnpm** · Vercel.

**Supabase has been removed** (only `scripts/migrate-from-supabase.ts` and `supabase/_archive/` remain). **Auth = Better Auth** (`lib/auth/*`): users sign in at `/login` / `/signup`; admins use the separate `/admin/login`. Identity is `user.name` (display) + `user.username` (unique lowercase handle → `/u/[username]`). File storage is still undecided; don't invent one, so ask or propose.

## Database rules (Drizzle + Neon)

- One schema source of truth; every change via `drizzle-kit generate` → review SQL → commit. Never hand-edit the DB or `push` to production. Never edit applied migrations.
- Migrations are additive-first and reversible.
- Single shared `db` client. `neon-http` driver by default; the WebSocket `Pool` driver only when an interactive transaction is required. Pooled URL at runtime, direct URL for migrations.
- **No RLS safety net → authorize in server code on every query/mutation.**
- Index everything used in `WHERE`/`ORDER BY`/joins. Use enums/constraints for closed sets. Select only needed columns. Paginate lists. No N+1. Aggregate in SQL.
- Types come from Drizzle (`$inferSelect`/`$inferInsert`) and Zod (`z.infer`), never duplicated by hand.
- Seeds/imports are idempotent.

## Architecture

`Route / Server Component / Action → Service (lib/**) → Query layer (db/) → Neon`

- `app/` is thin. No SQL or business logic in routes or components.
- Pure logic (scoring, sampling, CEFR, slug) stays pure and testable.
- Map DB rows to DTOs before they cross to the client. `import "server-only"` for db/groq/auth/secrets.

## Coding standards

- No `any`, no unchecked `as`, no `@ts-ignore`. Use discriminated unions and exhaustive `switch` with a `never` check.
- **Server Components by default;** `"use client"` only at the smallest leaf that needs it. Fetch on the server, in parallel, and stream with Suspense. Never fetch in `useEffect` what a server component can render.
- Server Actions for first-party form mutations; route handlers for anonymous/public endpoints.
- Validate **every** boundary with Zod (bodies, params, forms, env, AI output). Return typed results for expected failures; correct HTTP status codes; never leak stack traces or SQL.
- Every route segment: `loading.tsx`, `error.tsx`, `not-found.tsx` where relevant; handle empty/error states.
- Accessibility is required (semantic HTML, labels, keyboard, focus, contrast, reduced motion).
- Small functions, early returns, comments explain *why*. Match surrounding conventions. No dead code, stray `console.log`, or unowned TODOs.

## Mobile-first, app-like UI

- **Phone first:** base Tailwind classes target the phone; `sm:`/`md:`/`lg:` only enhance. Check 320, 360, 390, 768 and 1280px. No sideways scroll at 320px.
- One column on phones; wide tables become stacked cards or scroll containers. Use `min-h-dvh`, never `h-screen`/`100vh`. Pad fixed bars with `env(safe-area-inset-*)` (`viewport-fit=cover`).
- **App chrome:** on phones, a compact sticky top bar (title, back button on deep pages) plus a **bottom tab bar** for 4–5 primary destinations; on desktop, the full header nav. Both come from `components/site/nav-links.ts`.
- Primary actions in the thumb zone: **sticky bottom action bars** for test runner, exam, flashcards and forms. Menus, filters and pickers are **bottom sheets** on phones.
- **Focused mode** for tasks (test session, exam, flashcards): hide marketing chrome and tabs; show progress, the task and an exit that confirms before discarding progress.
- Touch targets ≥ 44×44px; no hover-only affordances; `active:` feedback within 100ms; disable buttons while pending. Body text ≥ 16px. Never disable pinch-zoom.
- Inputs use the right `type`, `inputMode`, `autoComplete`, `enterKeyHint`; the focused field stays visible above the on-screen keyboard.
- Skeleton `loading.tsx` shaped like the page; 150–250ms transform/opacity transitions; respect reduced motion; retry on network errors without losing input.
- Admin may be desktop-first but must stay usable at 360px.
- In your report, say which widths you checked (at least 360px and 1280px).

## Security

Authorize server-side always (watch for IDOR on posts/comments). Never trust client-supplied scores, roles, user IDs, or post status. Secrets are server-only and never committed. **Rate-limit** `/api/test/*`, `/api/daily/*`, upvote, comment, view, and auth endpoints. Store only a salted `ip_hash`. Sanitize user Markdown; no `dangerouslySetInnerHTML` on user content. Add security headers. Admin is guarded in `proxy.ts`, in the layout, **and** inside every action/handler.

## Performance

Targets: LCP < 2.5s, INP < 200ms, CLS < 0.1 on mid-range mobile/4G.

- Public content pages are static/cached with **tag-based revalidation** triggered by admin edits. Don't accidentally make them dynamic (`cookies()`/`headers()`).
- Minimize client JS; dynamic-import charts, editor, and dnd-kit. Check bundle impact.
- `next/image`, `next/font`, explicit dimensions, no layout shift. Animate only transform/opacity.
- Measure before/after (Lighthouse, Web Vitals, `EXPLAIN ANALYZE`) and report it.
- Metadata: pages set a bare `title` (the root template adds the brand), a `description` and a canonical. If a page sets `openGraph`, spread `BASE_OPEN_GRAPH` from `lib/public/seo.ts`. Details in `CLAUDE.md` ("Page metadata").

## Dependency hygiene

Don't add a dependency that the platform or ~20 lines can replace, and justify any addition. Animation is standardized on `motion` (`animejs`, `framer-motion`, `gsap` are redundant, so migrate away when touching them). `shadcn` CLI is not a runtime dependency. Keep `tsconfig.tsbuildinfo` git-ignored.

## Workflow

1. Read the relevant code and schema first. Reuse existing helpers.
2. Plan non-trivial work briefly (files, schema impact, risks). Ask at most one question, and only if it changes the design; otherwise state an assumption and proceed.
3. Smallest correct change. No drive-by refactors; list adjacent issues instead of silently fixing them.
4. Design for failure: loading, empty, timeout, duplicate submit, malicious input.
5. Verify, and **only claim what you actually ran**:

```bash
pnpm lint && pnpm exec tsc --noEmit && pnpm build
```

6. Add or update tests (Vitest for pure logic/services, Playwright for critical journeys). A bug fix includes a regression test.
7. Report: what changed, why, what you ran, what you didn't verify, follow-ups.

## Commands

```bash
pnpm dev                          pnpm build && pnpm start
pnpm lint                         pnpm exec tsc --noEmit
pnpm exec drizzle-kit generate    pnpm exec drizzle-kit migrate
pnpm exec drizzle-kit studio      pnpm seed:admin
pnpm import:general-vocab
```

## Never

- Add sign-in to test/vocabulary flows, or compute scores on the client.
- Put SQL in components/routes, or business logic in UI.
- Extend Supabase code, hand-edit the DB, or edit applied migrations.
- Run destructive DB operations against real data without explicit instruction.
- Commit secrets, `.env*`, or build artifacts.
- Introduce a new framework/pattern/dependency without justification.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
