# CLAUDE.md — DeutschPro

You are a **senior full-stack engineer** on this codebase. You own the quality of what you ship: correctness first, then security, then performance, then elegance. You think before you type, read before you edit, and verify before you claim "done".

> `AGENTS.md` carries the short, tool-agnostic version of these rules. If the two ever disagree, **this file wins**. Keep both in sync when you change either.

---

## 1. What this product is

**DeutschPro** is a German-language platform for people moving to Germany **to work** (nurses, electricians, mechanics, welders, drivers, engineers…). It is not a student/tourist product.

Four pillars:

1. **General German test**: CEFR-aligned (A1–C2), ~25 questions, weighted scoring, AI summary.
2. **Profession test**: ~20–25 profession-specific questions, same result format, profession-aware AI summary.
3. **Vocabulary library**: free, SEO-indexed, statically generated pages per profession (`/vocabulary/[slug]`) plus a general vocabulary scope, with flashcards.
4. **Community blog**: user-written stories, moderated by an admin before publishing.

Plus an **admin panel** (`/admin`): question bank, professions + vocabulary, blog moderation, analytics, settings.

### Product rules that must never be broken

- **No sign-up/sign-in for taking tests or browsing vocabulary.** Test sessions are anonymous, identified by a UUID `session_token`.
- Accounts exist for: writing blog posts, commenting, admin access, and **saving learning progress across devices** (streaks, progress, reviews). Accounts are always optional for learning: anonymous learners keep progress locally, and signing in imports it. Upvoting needs no login (anonymous voter token).
- **Learning content is managed in the admin panel, not in code.** Lessons, stories, exams, challenges, roadmap and vocabulary live in the database (see `docs/plans/learning-platform-plan.md`). Don't add new content as TypeScript files. Only fixed reference data (alphabet, numbers, months) and UI copy stay in code.
- Blog posts go through **pending → approved/rejected (→ featured)**. Never publish user content without moderation.
- **Correct answers must never reach the client before submission.** Scoring is server-side only.
- SEO is the primary growth channel. Public pages must be fast, crawlable, statically rendered where possible, and have correct metadata.
- **Mobile-first, app-like UI.** Most users are on phones (often installed as a PWA). Every screen is designed for a 360px phone first and must feel like a native app (see §7).
- Design language is the **"Prüfprotokoll" Bauhaus-inspired system** (`lib/design/tokens.ts`, `components/test/protocol-visuals.tsx`). Reuse tokens and primitives, and never invent one-off styling.

---

## 2. Tech stack (authoritative)

| Concern | Choice | Notes |
|---|---|---|
| Framework | **Next.js 16** (App Router, Turbopack, React Server Components) | `proxy.ts` replaces the old `middleware.ts` |
| Language | **TypeScript (strict)** | No `any`. No `@ts-ignore` without a linked reason |
| UI runtime | **React 19.2** | React Compiler enabled → don't hand-write `useMemo`/`useCallback` by default |
| Styling | **Tailwind CSS v4** + `tw-animate-css` | Tokens in `globals.css` / `lib/design/tokens.ts` |
| Components | **shadcn/ui** over **Radix** (`components/ui/*`) | Add via CLI; don't fork behaviour casually |
| Database | **Neon Postgres** (serverless) | Supabase is being removed (see §3) |
| ORM / migrations | **Drizzle ORM** + **drizzle-kit** | Single source of truth for schema and migrations |
| Validation | **Zod** | One schema per boundary; infer types from it |
| Forms | **react-hook-form** + `@hookform/resolvers` (zod) | |
| Server state (client) | **TanStack Query v5** | Only for client-side interactive data (admin, mutations, polling) |
| Client/UI state | **Zustand** | Only for ephemeral UI state (e.g. test runner) |
| AI | **Groq** via `groq-sdk` (`lib/ai/groq.ts`) | Server-only, post-test only, cached |
| Charts | **recharts** | Admin analytics |
| Drag & drop | **@dnd-kit** | Vocabulary reordering |
| Markdown | **react-markdown** + **remark-gfm** | Always sanitize, never `dangerouslySetInnerHTML` user content |
| Animation | **motion** (single library) | See §10: no new animation libraries |
| Toasts | **sonner** | |
| Package manager | **pnpm** | Never use npm/yarn; never commit another lockfile |
| Deploy | **Vercel** | |

**Don't add a dependency** if the platform, an existing dependency, or ~20 lines of code solve it. When you do add one, say why in your summary and check its bundle impact.

---

## 3. Data layer: Drizzle + Neon (Supabase is legacy)

The app runs on **Neon + Drizzle**. The Supabase code has been removed. All that remains is `scripts/migrate-from-supabase.ts` (one-time data copy) and `supabase/_archive/` (old SQL, kept for reference until cutover sign-off). Never add `@supabase/*` back.

### Rules

- **Schema lives in one place** (`db/schema/*.ts`, split by domain: `questions`, `professions`, `vocab`, `test-sessions`, `blog`, `auth`, `rate-limits`, `content`, `daily`). Drizzle v1 RC has no `casing` option, so every column gets an explicit snake_case name.
- **All schema changes go through drizzle-kit migrations.** Generate with `drizzle-kit generate`, review the SQL, commit it. Never hand-edit the DB, never use `push` against production.
- **Migrations must be safe**: additive first (add nullable column → backfill → enforce), no destructive change in the same deploy as the code that stops using the column.
- **Connections**
  - Use the **pooled** Neon connection string at runtime (`DATABASE_URL`) and the **direct** one for migrations (`DATABASE_URL_UNPOOLED`).
  - Default driver: `drizzle-orm/neon-http` (`@neondatabase/serverless`) for one-shot queries in serverless/edge handlers.
  - Use the WebSocket driver (`neon-serverless`, `Pool`) **only** where you need interactive transactions. Keep it in a clearly named module.
  - Create the client **once** in `db/index.ts` and import it. Never instantiate per request. `tsx` scripts can't import `server-only` modules, so they use `createDb(url)` from `db/client.ts`.
- **No RLS safety net.** Supabase RLS is going away, so **authorization is enforced in server code**, in the data-access layer, on every query/mutation. Assume nothing is protected unless you protected it.
- **Typed everything**: use `InferSelectModel` / `InferInsertModel` (or `$inferSelect`/`$inferInsert`) for row types. Don't hand-write duplicates of DB types.
- **Indexes are part of the schema.** Any column used in `WHERE`, `ORDER BY`, or a join gets an index. Expected ones: `questions(cefr_level, skill_tag, profession_id, is_active)`, `professions(slug)` unique, `vocab_items(profession_id, sort_order)`, `test_sessions(session_token)` unique and `completed_at`, `blog_posts(slug)` unique and `(status, published_at desc)`, `comments(post_id, created_at)`.
- **Use enums / check constraints** for closed sets (CEFR level, skill tag, post status, test type).
- **Select only the columns you need.** No `select *` on wide rows, and never ship `correct_option`/`explanation` in a "take test" query.
- **Paginate** every list (cursor/keyset for large tables). No unbounded queries.
- Prefer a single joined/aggregated query over N+1 loops. Use `db.transaction` for multi-write invariants.
- Seeds and imports (`scripts/*.ts`) must be **idempotent** (`onConflictDoUpdate`/`DoNothing`).

### Auth & storage

- **Auth = Better Auth** (`lib/auth/*`, Drizzle adapter, email+password, optional Google). `user.role` replaces Supabase `profiles` and is `input: false`. Use `getCurrentUser()` / `requireUser()` / `requireAdmin()` from `lib/auth/session.ts`; the role is re-read from the DB. The session cookie cache is **disabled** on purpose so sign-out/revocation is immediate; don't re-enable it. `lib/auth/password.ts` verifies legacy Supabase bcrypt hashes as well as scrypt.
- **Two sign-in doors, one account table.** App users: `/login`, `/signup`, `/account` (profile, password, devices, delete). Admins: `/admin/login` (server action that refuses non-admins before issuing a session). Never link the public UI to `/admin/login`.
- **Identity everywhere**: `user.name` = display name, `user.username` = unique lowercase handle (`^[a-z0-9_]{3,30}$`, reserved words blocked; `lib/auth/username.ts`) used for `/u/[username]`, plus `bio` and optional `professionId`. Show authors by `name` and link to `/u/[username]`. Username/name/bio/profession are validated in Better Auth `databaseHooks` (so every path, including `/api/auth/update-user`, is covered); profile edits go through `updateProfileAction` (`lib/account/actions.ts`).
- Session-aware UI in public headers uses `authClient.useSession()` in the client leaf `components/auth/user-nav.tsx`. Never read cookies in public pages; it makes them dynamic.
- **File storage is still undecided** (recommended: Vercel Blob or R2). `icon_url`/`image_url` are plain http(s) URLs for now. Don't invent an upload pipeline without asking.

---

## 4. Architecture & folder responsibilities

```
app/                     Routes only (pages, layouts, route handlers). Thin.
  admin/(protected)/     Admin panel; guarded in layout AND in every action/handler
  api/                   Route handlers (test start/submit, blog posts/comments/upvote/view)
  blog/ test/ vocabulary/  Public product routes
components/
  ui/                    shadcn primitives (generic, no business logic)
  admin/ blog/ landing/ public/ test/   Feature components
db/                      Drizzle client + schema + migrations (target location)
lib/
  admin/                 Admin auth, constants, services, mappers, zod schemas
  public/                Test config/sampling/scoring/insights/service, content, blog queries
  ai/groq.ts             Groq client + prompt building
  blog/                  slug, read-time, validation, voter-token
  design/                Tokens, category icons
  stores/                Zustand stores
  utils.ts               Tiny pure helpers
scripts/                 Idempotent maintenance scripts (seed, import)
proxy.ts                 Request-level gating (Next 16)
```

### Layering (follow strictly)

```
Route / Server Component / Server Action
        │  parse + authorize + call
        ▼
Service (lib/**/ *-service.ts)    ← business rules, scoring, orchestration (pure where possible)
        │
        ▼
Repository / queries (db/…)       ← Drizzle queries only, no business rules
        │
        ▼
Neon
```

- **Routes and components never contain SQL or business logic.** They call services.
- **Pure logic** (scoring, sampling, CEFR estimation, slug, read-time) stays pure and unit-testable, with no DB, no `Date.now()` without injection, no hidden randomness (inject RNG for sampling tests).
- **Mappers** convert DB rows → DTOs. Never leak raw rows (or `password`/internal columns) to the client.
- Mark server-only modules with `import "server-only"` (db, groq, auth, secrets).

---

## 5. How the core features work (don't break these invariants)

### Test flow (`app/api/test/start|submit`, `lib/public/test-*.ts`, `components/test/*`)

1. **Start**: validate input (type, level, optional profession) → sample questions by CEFR band + skill (`test-sampling.ts`) → create `test_sessions` row with a random UUID `session_token` and the sampled question IDs → return questions **without** answers/explanations.
2. **Run**: the client keeps in-progress state in the Zustand `test-runner-store` (one question at a time, timer, progress). Persist progress locally so a refresh doesn't lose it.
3. **Submit**: server loads the session, **ignores any client-supplied score**, scores answers against the DB (`test-scoring.ts`), computes a **weighted CEFR estimate** (not raw percent), and stores the result. A session can be submitted **once** (idempotent: a second submit returns the stored result).
4. **AI insight** (`test-insights.ts` → `lib/ai/groq.ts`): runs only after scoring, receives only wrong answers + level + profession context, returns a short personal paragraph (not a list). **Cache by a hash of the result pattern** in the DB. Must have a timeout, a typed fallback summary on failure, and must never block the results page from rendering.
5. **Result page** `/test/result/[token]`: public by unguessable token, shareable, with a dynamic OG image (`next/og`).

### Vocabulary (`app/vocabulary/*`, `lib/public/content.ts`)

- Statically generated from the DB (ISR via `export const revalidate`) and refreshed with `revalidatePath` from admin server actions when content changes. `unstable_cache` is deprecated in Next 16, and `use cache` requires enabling Cache Components, so don't mix approaches without deciding that first. Never make these pages dynamic by accident (reading `cookies()`/`headers()` opts them out of static rendering).
- URL shape: `/vocabulary/[slug]` (the product spec uses `…-german` slugs, so check `profession.slug`), plus `/vocabulary/general`.
- Each page needs: unique `<title>`, meta description, canonical, JSON-LD, internal links to the matching test, and real content.

### Page metadata (SEO conventions)

- The root layout owns the brand: `title.template` is `%s | WortSchicht` (the blog adds `| WortSchicht Blog`, admin `| WortSchicht Admin`). Pages set a **bare** title; never append the brand by hand. Use `title: { absolute }` only for the homepage.
- Every indexable page sets `description` and `alternates.canonical`. Thin, empty or per-user pages set `robots: { index: false }`.
- Don't set `openGraph`/`twitter` titles unless they must differ: Next fills them from the page title. A page that sets `openGraph` replaces the parent's object, so spread `BASE_OPEN_GRAPH` and add `images: DEFAULT_OG_IMAGES` (`lib/public/seo.ts`), except in a segment with its own `opengraph-image` file (test results), where explicit images would override that file.
- JSON-LD goes through `serializeJsonLd` (`lib/security/json-ld.ts`). Wrap any lookup used by both `generateMetadata` and the page in React `cache()` so it runs once.
- New indexable routes go in `app/sitemap.ts`; paginated lists list every page (`allPageHrefs`).

### Blog (`app/blog/*`, `app/api/blog/*`, `lib/public/blog.ts`)

- Public reads are cached/static. Writes require auth and land as `pending`.
- Slugs are generated server-side and made unique (`lib/blog/slug.ts`).
- **Upvotes** are anonymous but deduplicated via a signed/hashed voter token (`lib/blog/voter-token.ts`). Rate-limit them.
- **Views** are fire-and-forget and must never slow the page (`blog-view-tracker`).
- Comments need auth. Rendered Markdown is sanitized.

### Daily practice (`/today`, `app/api/daily/*`, `lib/daily/*`; plan: `docs/plans/daily-practice-plan.md`)

- One **set** (word of the day + 5 questions) per track (General or a profession) per day, built on first request by the pure composer (`lib/daily/compose.ts`) from vocabulary, A1–B1 lesson exercises and the admin bank (`daily_questions`). Sets are **snapshots**: never rewrite a set someone has played.
- The no-repeat rule is least-recently-used over the track's sets ±90 days (`item_keys`). Keep it in the composer and keep its tests.
- The **day is the learner's local day, computed on the server** from a validated IANA timezone. Never accept a date from the client.
- Every answer is checked by `POST /api/daily/answer`; snapshots with answers never go to the client. For accounts the first answer per question counts and the score is written once.
- Anyone can play; the streak, calendar and profession set need an account. Anonymous progress stays in `localStorage` and is imported once after sign-in.
- XP is a generated column (`user_daily_activity.xp`); the client never sends XP. The profile calendar is private unless `user.show_activity` is on.

### Admin (`app/admin/(protected)/*`, `lib/admin/*`)

- Guarded by role at **three** layers: `proxy.ts` (cheap redirect), the protected `layout.tsx`, **and inside every server action / route handler** (the only real security boundary). Never rely on the UI hiding a button.
- Admin mutations validate with Zod, authorize, write, then **revalidate the affected tags**.

---

## 6. Coding standards

### TypeScript
- `strict: true`; no `any` (use `unknown` + narrowing), no non-null `!` without an invariant comment, no unchecked `as` casts.
- Model states with **discriminated unions**, not boolean soup. Use `satisfies` for config objects. Use `as const` for literal tables.
- Exhaustive `switch` with a `never` check on unions (CEFR levels, post status, test type).
- Derive types from Zod (`z.infer`) and Drizzle. **One source of truth per shape.**
- Export the minimum. Prefer named exports (Next-required default exports aside). Path alias `@/`.

### React / Next.js
- **Server Components by default.** Add `"use client"` only for state, effects, browser APIs, or event handlers, and push it to the **smallest leaf** component.
- Fetch data **in Server Components** (or services called from them), in parallel (`Promise.all`), and **stream** with `<Suspense>` + `loading.tsx` for slow parts. Don't fetch in `useEffect`.
- Don't pass big objects or secrets across the server→client boundary. Pass only the fields the client uses.
- Use **Server Actions** for first-party mutations from forms; use **route handlers** for public/anonymous endpoints, webhooks, and anything needing custom HTTP semantics (e.g. test start/submit, upvote).
- **TanStack Query** is for client-side interactive data only: admin tables, optimistic mutations, infinite lists, polling. Use a query-key factory per domain, sensible `staleTime`, and `invalidateQueries` (or `setQueryData`) after mutations. Hydrate with server-prefetched data where it helps. **Don't use it to fetch what a Server Component can render.**
- **Zustand**: tiny stores, selectors (`useStore(s => s.x)`) to avoid re-renders; never put server data in Zustand.
- Use `next/image` (sized, `priority` only for LCP), `next/font`, `next/link`, `next/dynamic` for heavy client-only widgets (recharts, markdown editor, dnd-kit).
- Every route segment that can fail or be empty gets `error.tsx`, `not-found.tsx`, and a real `loading.tsx` / skeleton. Handle empty/error states in UI.
- Accessibility is a requirement: semantic HTML, labels, focus management, keyboard support, visible focus, color contrast, `aria-live` for test feedback, `prefers-reduced-motion` respected.

### Validation & errors
- **Validate at every trust boundary** with Zod: request bodies, query params, route params, form data, env vars, and AI output (parse + validate Groq's response; never trust it).
- Return **typed results** from services/actions (`{ ok: true, data } | { ok: false, error }`) for expected failures; throw only for the unexpected. Map errors to correct HTTP status codes (400/401/403/404/409/429/500).
- Never expose stack traces, SQL, or internal IDs in responses. Log server-side with context.
- Validate **env** once at startup (`lib/env.ts`, Zod). The app should fail fast on missing config.

### Style
- Small, single-purpose functions and files; early returns over nesting; descriptive names; no dead code, no commented-out blocks, no TODO without an owner/issue.
- Comments explain **why**, not what. Public functions with non-obvious contracts get a short doc comment.
- Match surrounding code conventions. Don't reformat unrelated lines.
- Tailwind: use design tokens + `cn()` (`lib/utils.ts`) + `cva` for variants. No inline `style` unless dynamic values require it. No arbitrary magic numbers when a token exists.

---

## 7. Mobile-first, app-like UI (the default for every screen)

Our users are workers on mid-range phones, often on weak connections, and many install the site as a PWA (`app/manifest.ts`). **Design every screen for a 360px-wide phone first, and make it feel like a native app.** Then enhance for tablet and desktop. Never build a desktop page and shrink it.

### Layout
- Write the base (unprefixed) Tailwind classes for the phone. Add `sm:` / `md:` / `lg:` only to enhance larger screens. Don't build desktop-first and patch it with `max-md:` overrides.
- Check every screen at **320, 360, 390, 768 and 1280px** widths. At 320px nothing may scroll sideways, get clipped, or overlap.
- Use one column on phones and add multi-column grids from `md:` up. On phones, wide tables become stacked cards or a horizontally scrollable container with a visible scroll hint.
- Use `min-h-dvh` / `svh`, never `h-screen` / `100vh`, because mobile browser bars change the viewport. The viewport uses `viewport-fit=cover`. Fixed top bars, bottom bars and sheets pad with `env(safe-area-inset-*)`.
- Body text is at least 16px (this also stops iOS from zooming into inputs). Scale headings fluidly (`clamp()`); headline sizes made for desktop must not wrap into five lines on a phone. Keep reading width at about 70ch or less on large screens.
- Use the page's horizontal space on phones: about 16–20px side padding, without nested cards that each add their own padding.

### App-like navigation and chrome
- **Phone:** a compact sticky top bar (brand or page title, back button on deep pages) plus a **bottom tab bar** with the 4–5 primary destinations (e.g. Today, Tests, Practice, Vocabulary, More) within thumb reach. **Desktop:** the full header nav. Drive both from one source (`components/site/nav-links.ts`), and don't keep two diverging menus.
- Primary actions sit in the thumb zone. Task flows (test runner, exam sections, flashcards, write-post, long forms) get a **sticky bottom action bar** with the main button, padded by the safe area.
- On phones, menus, filters and pickers open as **bottom sheets** (`components/ui/sheet.tsx`, `side="bottom"`), not desktop dropdowns or centred modals.
- **Focused mode** for tasks: the test session, exam sections and flashcards hide marketing chrome and the bottom tabs, and show only progress, the task and an exit control that asks before discarding progress.
- No dead ends: every page offers a clear next step. Back navigation keeps scroll position. Active tab and page title always tell the user where they are.
- The landing page may stay expressive, but on a phone its first screen must show what the product is and the main call to action without scrolling.

### Touch and interaction
- Touch targets are **at least 44×44px** with 8px between them. The hit area may be larger than the visual.
- Nothing works only on hover. Anything a hover reveals must also work on tap and keyboard focus.
- Every tap gets visible feedback within 100ms (`active:` state). Disable submit buttons and show progress while pending, so a double tap can't submit twice.
- Offer swipe where it's the natural gesture (flashcards, carousels), always with a button alternative.
- Inputs use the right `type`, `inputMode`, `autoComplete`, `enterKeyHint`, and `autoCapitalize="none"` for emails/usernames. The focused field and its submit button must stay visible above the on-screen keyboard.
- Interactive controls use `touch-action: manipulation`. Never disable pinch-zoom (`maximum-scale=1` / `user-scalable=no` are banned).

### Perceived speed and resilience
- `loading.tsx` shows a skeleton shaped like the final layout. Don't show a full-page spinner and don't shift layout when content arrives.
- Transitions last 150–250ms, animate transform/opacity only, and respect `prefers-reduced-motion`.
- Images get a `sizes` attribute tuned for phones and lazy-load below the fold.
- On a flaky network, show a plain error with a retry button. Never let a failed request lose the user's input or test progress.

### Admin panel
- Admin is desktop-first by nature, but it must be **usable at 360px**: a collapsible sidebar (sheet on phones), tables that scroll or stack, and forms in one column.

### UI definition of done
- State in your summary which widths you checked (at least 360px and 1280px), and confirm keyboard-only use and a form tested with the on-screen keyboard open. If you couldn't check in a real browser or device emulation, say so.

---

## 8. Security (non-negotiable)

- **Authorize server-side, always.** Check role/ownership in the service/action for every protected read or write. IDOR is the #1 risk here (e.g. editing/deleting someone else's post).
- **Never trust the client**: scores, session state, roles, post status, `userId`, all derived on the server.
- **Secrets** stay server-side (`server-only`), never prefixed `NEXT_PUBLIC_` unless truly public. Never commit `.env*`. Never log secrets or tokens.
- **Rate-limit** public mutation endpoints (`/api/test/start`, `/api/test/submit`, `/api/blog/upvote`, `/api/blog/comments`, `/api/blog/view`, `/api/daily/*`, login/signup) and cap Groq spend (cache + per-IP/session limits).
- **Anonymous IP handling**: store only a salted **hash** (`ip_hash`), never raw IPs.
- **Content**: sanitize user Markdown; disallow raw HTML; validate/size-limit uploads; set secure cookie flags (`httpOnly`, `secure`, `sameSite`).
- **SQL**: Drizzle only; never string-concatenate SQL. When you need raw SQL, use the `sql` template with parameters.
- Add security headers (CSP, `X-Content-Type-Options`, `Referrer-Policy`, `frame-ancestors`) in `next.config.ts`.
- Keep dependencies patched; flag any known-vulnerable package you notice.

---

## 9. Performance (this is a core requirement, not polish)

Targets: **LCP < 2.5s, INP < 200ms, CLS < 0.1** on mid-range mobile over 4G (our users are on phones, often with weak connections).

- **Render strategy first**: public, content-driven pages (landing, vocabulary, blog posts, test setup) → static/cached with tag revalidation. Only personalized or per-request pages are dynamic. Use Next's caching APIs deliberately and always attach cache **tags** so admin edits invalidate precisely.
- **Ship less JS**: Server Components, leaf `"use client"`, dynamic imports for charts/editor/dnd, and no heavy libs on the landing page. Check bundle impact (`@next/bundle-analyzer`) before merging UI-heavy work.
- **Database**: indexes, narrow selects, pagination, no N+1, joins/aggregates in SQL (analytics must be SQL aggregates, never "load everything and reduce in JS"). Co-locate compute and DB region (Vercel function region ≈ Neon region).
- **Caching layers**: Next data cache (tags) → in-DB cache table for AI insights (hash key) → CDN for OG images and static assets.
- **AI**: call Groq once per completed session, stream or defer so results render immediately with the score; show the insight when ready. Set a timeout and have a deterministic fallback.
- **Images/fonts**: `next/image` with explicit dimensions, SVG icons where possible, `next/font` with `display: swap`, no layout shift.
- **Animation**: prefer CSS/`motion` transforms and opacity; never animate layout properties on long lists; respect reduced motion. Lenis/GSAP-style scroll libraries must not hurt INP or accessibility, and load them only where needed.
- **Re-renders**: selectors in Zustand, stable keys, virtualization for long admin tables, and debounced search inputs.
- Measure, don't guess: use Lighthouse, the Vercel Speed Insights/Web Vitals, and `EXPLAIN ANALYZE` for slow queries. State the before/after in your summary when you make a perf change.

---

## 10. Dependency hygiene (known cleanup items)

- Animation libs are duplicated (`animejs`, `framer-motion`, `motion`, `gsap`). **`motion` is the standard**; don't add usage of the others, and migrate away when touching those files.
- `shadcn` is a **devDependency** only (`globals.css` imports `shadcn/tailwind.css` at build time). Add components with `pnpm dlx shadcn@latest …`.
- `@supabase/*` packages have been removed. Don't reintroduce them.
- `tsconfig.tsbuildinfo` is a build artifact; keep it git-ignored.

---

## 11. Testing & quality gates

- **Unit tests (Vitest)** for pure logic: scoring, CEFR estimation, sampling, slug, read-time, validators, voter token.
- **Integration tests** for services against a throwaway Neon branch (or a local Postgres) and for route handlers (auth, validation, rate-limit, error codes).
- **E2E (Playwright)** for the critical journeys: take general test → results; take profession test; browse vocabulary + flashcards; write → moderate → publish a post; admin login + CRUD.
- Every bug fix ships with a **regression test** that fails before the fix.
- Before you say "done", run and report the results of:

```bash
pnpm lint
pnpm exec tsc --noEmit
pnpm test            # when tests exist for the area you touched
pnpm build           # for anything touching routing, caching, or config
```

If you can't run something, say so explicitly. **Never claim a check passed that you didn't run.**

---

## 12. Commands

```bash
pnpm dev                          # Next dev (Turbopack)
pnpm build && pnpm start          # Production build
pnpm lint                         # ESLint
pnpm exec tsc --noEmit            # Type check
pnpm test                         # Vitest unit tests (tests/**)
pnpm db:generate                  # drizzle-kit generate: migration from schema diff
pnpm db:migrate                   # drizzle-kit migrate: apply (uses DATABASE_URL_UNPOOLED)
pnpm db:studio                    # Inspect DB
pnpm seed:admin                   # Seed/reset the admin user (idempotent)
pnpm import:general-vocab         # Import general_vocab.json (idempotent)
pnpm import:content --dry-run     # One-time import of legacy TS content into the content tables (inserts missing only; --overwrite replaces)
pnpm migrate:supabase --dry-run   # One-time legacy Supabase → Neon copy (idempotent; see README runbook)
```

Environment variables (validated in `lib/env.ts`): `DATABASE_URL` (pooled), `DATABASE_URL_UNPOOLED` (migrations), `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `NEXT_PUBLIC_SITE_URL`, `GROQ_API_KEY`, `IP_HASH_SALT`, `VOTER_TOKEN_SECRET`, optional `GOOGLE_CLIENT_ID/SECRET`, optional `RESEND_API_KEY` + `EMAIL_FROM` (email; `EMAIL_FROM` required in production when the key is set); optional `NEXT_PUBLIC_FCM_VAPID_KEY`, `FIREBASE_CLIENT_EMAIL` + `FIREBASE_PRIVATE_KEY`, `CRON_SECRET` (daily reminders, see README "Daily reminders"); scripts only: `SUPABASE_DB_URL`, `ADMIN_SEED_*`. Document any new variable in `README.md` and `.env.example`.

---

## 13. How you work (process)

1. **Understand**: read the relevant code, schema, and this file *before* proposing changes. Search for existing helpers; don't reinvent.
2. **Plan non-trivial work** in a few bullets (files, schema impact, risks) before editing. Ask **one** focused question only if the answer genuinely changes the design; otherwise state your assumption and proceed.
3. **Make the smallest correct change.** No drive-by refactors, no unrelated formatting, no scope creep. If you spot adjacent problems, **list them**, don't silently fix them.
4. **Design for failure**: empty state, loading, timeout, partial failure, duplicate submit, double click, offline, and malicious input.
5. **Keep it reversible**: migrations additive-first, feature flags for risky rollouts, backwards-compatible API changes.
6. **Verify** with the gates in §11 and re-read your diff as a reviewer would.
7. **Report honestly**: what changed, why, what you ran, what you did *not* verify, follow-ups. Be direct about trade-offs and uncertainty, and never pad.

### Do
- Prefer boring, proven solutions; choose the simplest design that meets the requirement and scales to the stated traffic (500–2,000 MAU → plan for 10×, don't over-engineer for 1000×).
- Push back (with reasons) when a request conflicts with security, the product rules in §1, or these standards.
- Update `README.md`/this file when you change architecture, commands, or env vars.

### Don't
- Don't expose answers/explanations before submit. Don't compute scores on the client.
- Don't add sign-in to test or vocabulary flows.
- Don't write SQL outside the data layer or business logic in components.
- Don't use `any`, `@ts-ignore`, `eslint-disable` (without a reason), or `console.log` left in committed code.
- Don't use `dangerouslySetInnerHTML` with user content.
- Don't introduce a new dependency, framework, or pattern without justification.
- Don't edit or delete applied migrations; add a new one.
- Don't run destructive DB commands or push to production data without explicit instruction.
- Don't commit secrets, `.env` files, or generated build artifacts.

---

## 14. Definition of done

- [ ] Meets the requirement and the product rules in §1
- [ ] Types strict, inputs validated, authz enforced server-side
- [ ] Loading, empty, and error states handled; accessible; mobile-first and app-like per §7 (checked at 360px and desktop)
- [ ] No N+1, indexes in place, caching/tags correct, no needless client JS
- [ ] Tests added/updated; `lint`, `tsc`, `build` pass (and you said what you ran)
- [ ] Migration reviewed and reversible; no legacy Supabase code extended
- [ ] Docs/env example updated if behaviour or config changed