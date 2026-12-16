# SEO and performance plan

Status: phase 1 shipped in the PR that adds this file. Phases 2–4 are proposals, ordered by expected impact per unit of effort.

## How this was measured

A production build (`pnpm build && pnpm start`) against a local Postgres seeded with two professions, ~60 vocabulary terms and one approved blog post. Every public route's `<head>` was dumped and checked, and per-page weight was measured from the served HTML (font preloads, CSS files, JS chunks gzipped). Pages were checked in headless Chromium at 360px and 1280px. Real-device Web Vitals were **not** measured; do that on the Vercel deployment (Speed Insights) before and after each phase.

## Findings (before phase 1)

### SEO

| # | Finding | Impact |
|---|---|---|
| 1 | The root layout set `openGraph.title`/`twitter.title` to the homepage headline. Next only fills those from a page's own title when the inherited value is empty, so **every page except 4 shared the homepage headline** on WhatsApp, Facebook, LinkedIn and X. | High: sharing is a stated growth channel |
| 2 | **No `og:image` on any page** except test results. Links shared from grammar, vocabulary, exam or blog pages had no preview card. | High |
| 3 | No title template; ~15 pages had no brand in `<title>`, the rest appended it by hand (inconsistently: `| WortSchicht`, `| WortSchicht Blog`, `| WortSchicht Admin`). | Medium |
| 4 | Landing page and `/blog` had no canonical. | Medium |
| 5 | No `Organization` / `WebSite` structured data, so search engines can't tie the brand name, logo and site together. | Medium |
| 6 | Vocabulary pages 2+ (`/vocabulary/[slug]/page/n`) are indexable and self-canonical but were **missing from the sitemap**; they were only reachable through the pager. | Medium: these pages hold most of the long-tail vocabulary content |
| 7 | Sitemap listed empty vocabulary pages, which the pages themselves mark `noindex`. | Low |
| 8 | `BlogPosting` JSON-LD had no `publisher`, `mainEntityOfPage` or `wordCount`; blog OG had no article time or author. Sitemap had no `lastmod` for posts. | Low–medium |
| 9 | Admin pages had no `noindex` meta (they are `Disallow`ed in robots.txt, which doesn't stop indexing of linked URLs). | Low |

### Performance

| # | Finding | Impact |
|---|---|---|
| 10 | Root layout loaded 6 font families. **Syne and Inter were unused.** Public pages render in Onest (`public-theme.css`), yet every page **preloaded 9 font files**, ~160 KB+, competing with the LCP on 4G. | High for LCP on mobile |
| 11 | Every public page ships **~305 KB gzipped JS** before page code. The global bundle includes Zod (~31 KB) and Better Auth's client (~12 KB), pulled in by the session-aware header, plus Radix (~34 KB) and the tutor chat. | High for INP/TBT on mid-range phones |
| 12 | Vocabulary and test pages used `revalidate = 60` although their content only changes through admin actions, which already call `revalidatePath`. Each visit after a minute triggers a background regen, waking the Neon compute. | Low–medium |
| 13 | `getProfessionBySlug` and `getBlogPostBySlug` ran twice per render (once in `generateMetadata`, once in the page). | Low |
| 14 | Every public page loads 5 CSS files, including the full landing stylesheet. | Low–medium |

## Phase 1: this PR

SEO
- Root `title.template` (`%s | WortSchicht`), blog and admin templates; manual suffixes removed. [3]
- Root OG/Twitter keep only site-wide fields (`type`, `siteName`, `locale`, `card`); titles and descriptions now come from each page. Shared fields live in `lib/public/seo.ts` (`BASE_OPEN_GRAPH`, `DEFAULT_OG_IMAGES`). [1]
- Default share card `app/opengraph-image.tsx` (static, built once). Test results keep their dynamic per-level card. [2]
- Landing: own metadata, canonical, `Organization` + `WebSite` JSON-LD. `/blog` canonical. [4, 5]
- Sitemap: every page of each non-empty vocabulary list; empty lists left out; `lastModified` (publish date) for posts. [6, 7, 8]
- Blog posts: article OG (`publishedTime`, `authors`, `tags`) and fuller `BlogPosting`. [8]
- Admin layout `noindex, nofollow`. [9]

Performance
- Removed unused Syne and Inter. Plex Sans, Plex Mono and Unbounded are no longer preloaded (still loaded on first use). **Font preloads per page: 9 → 1 (33 KB).** [10]
- ISR for vocabulary and test pages: 60 s → 1 h; on-demand revalidation from admin is unchanged. [12]
- `cache()` around the two duplicated lookups. [13]

Not changed: JS bundle size (±1 KB), rendering modes (public pages were already static/SSG).

## Bug found on the way (not fixed here)

`blog_posts.updated_at` uses Drizzle's `$onUpdate`, so `incrementPublishedPostViews` bumps it on **every page view**. Two consequences:

- It can't be used as "last edited" for SEO (`dateModified`, sitemap `lastmod`), so this PR uses the publish date instead.
- Moderation uses `updated_at` as an optimistic-concurrency token. Featuring or re-moderating an already published post can be rejected as stale if a reader viewed it in between (from reading the code; not reproduced).

Fix: have the view (and any other counter) update set `updatedAt` to its current value, add a regression test, then use `updated_at` for `dateModified`/`lastmod`.

## Phase 2: next, highest impact

1. **Trim the global JS bundle** [11]. Render the header's signed-out state on the server and load the Better Auth client (and the Zod it pulls in) only after hydration or on interaction, e.g. `next/dynamic` for `UserNav` with a fixed-size placeholder so there is no layout shift. Mount `TutorChat` on first open instead of on every page, including admin. Expected: ~50–60 KB gzip off every page. Verify with `@next/bundle-analyzer`.
2. **Real-user baseline.** Turn on Vercel Speed Insights and record LCP/INP/CLS per route for a week before and after phase 2.
3. **Search Console.** Submit `sitemap.xml`, check coverage for `/vocabulary/*/page/*`, and watch for "Duplicate without user-selected canonical".

## Phase 3: SEO depth

1. **Per-entity OG images** for vocabulary (profession name + term count), grammar topics, exams and blog posts, using `opengraph-image.tsx` in each segment.
2. **More structured data**: `BreadcrumbList` on grammar, reading, listening and exam pages (vocabulary already has it); `Quiz`/`LearningResource` for grammar topics and mock exams; `Person` on `/u/[username]` is already there.
3. **Internal linking**: from each profession's vocabulary page to its reading/listening stories and grammar topics; "related professions" blocks. These pages are the long tail and depend on internal links.
4. **Content gaps**: a meta description audit for length (≤ 155 chars; several are longer and get truncated), and unique intro copy on each vocabulary page instead of only the profession description.
5. **Localisation (decision needed)**: the audience searches in English *and* in their own languages. If the UI is ever translated, add `hreflang` alternates and locale-prefixed routes; until then, nothing to do.

## Phase 4: performance depth

1. **CSS**: split `landing.css` so non-landing pages load only the shared public theme. [14]
2. **Blog list query**: select only the columns the card needs and compute word count in SQL instead of loading every post body (up to 100) on each regen; add keyset pagination once there are more than ~30 posts.
3. **Brand mark**: the OG cards and `BrandMark` still use the legacy "D." monogram; align them with the current WortSchicht logo.
4. **CSP**: move from `'unsafe-inline'` scripts to nonces once the rest of the app supports it (security, but also lets us drop inline bootstrap later).

## Verification checklist for each phase

- `pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm test`, `pnpm build`.
- Dump `<head>` for: `/`, `/test`, `/test/[slug]`, `/vocabulary/[slug]`, `/vocabulary/[slug]/page/2`, `/blog`, `/blog/[slug]`, `/grammar/[topic]`, `/exam`, `/u/[username]`, `/test/result/[token]`: one `<title>` with the brand once, a description, a canonical, `og:title` equal to the page title, `og:image` present (result page: its own card).
- Validate JSON-LD with Google's Rich Results Test on the deployed preview.
- Lighthouse mobile on `/`, `/vocabulary/[slug]` and `/grammar/[topic]` on the Vercel preview.
