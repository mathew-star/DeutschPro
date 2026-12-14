#!/usr/bin/env npx tsx
/**
 * One-way, idempotent copy of all data from the legacy Supabase Postgres into
 * Neon. IDs, timestamps and counters are preserved so foreign keys, result-page
 * tokens and blog URLs keep working. Safe to re-run (upserts on primary key),
 * which is how the cutover picks up deltas. Exception: `user` and `account`
 * rows are insert-only, so a re-run never undoes a password or role change
 * made in Neon (it still adds users who signed up in Supabase since).
 *
 * Requires in .env:
 *   SUPABASE_DB_URL        Supabase → Connect → Session pooler (read-only use)
 *   DATABASE_URL_UNPOOLED  Neon direct connection
 *
 * Usage:
 *   pnpm migrate:supabase                 # copy everything, then verify
 *   pnpm migrate:supabase --dry-run       # read + count only, no writes
 *   pnpm migrate:supabase --table=questions
 *
 * Passwords: Supabase stores bcrypt hashes in auth.users.encrypted_password.
 * They are copied verbatim into account.password; lib/auth/password.ts verifies
 * bcrypt as well as Better Auth's scrypt, so existing users keep their passwords.
 */

import { exitWithError } from "./_bootstrap";
import postgres from "postgres";
import { getColumns, getTableName, sql, type Table } from "drizzle-orm";
import type { PgTable } from "drizzle-orm/pg-core";
import { createDb } from "../db/client";
import * as s from "../db/schema";

const BATCH_SIZE = 500;

const TABLES = [
  "user",
  "account",
  "professions",
  "questions",
  "vocab_items",
  "test_sessions",
  "blog_posts",
  "comments",
  "blog_upvote_tokens",
] as const;
type TableName = (typeof TABLES)[number];

type Row = Record<string, unknown>;
type Source = postgres.Sql;
type Target = ReturnType<typeof createDb>;

const args = new Set(process.argv.slice(2));
const dryRun = args.has("--dry-run");
const onlyTable = process.argv
  .find((a) => a.startsWith("--table="))
  ?.slice("--table=".length) as TableName | undefined;

function requireEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    console.error(`Missing ${name} in .env`);
    process.exit(1);
  }
  return value;
}

function chunk<T>(items: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
  return out;
}

const toNumber = (v: unknown) => (v == null ? null : Number(v));

/** `SET col = excluded.col` for every non-PK column, so re-runs refresh rows. */
function excludedSet(table: Table, keyProps: string[]) {
  const set: Record<string, unknown> = {};
  for (const [prop, column] of Object.entries(getColumns(table))) {
    if (keyProps.includes(prop)) continue;
    set[prop] = sql.raw(`excluded."${column.name}"`);
  }
  return set;
}

async function upsertById(target: Target, table: PgTable, rows: Row[]) {
  const pk = getColumns(table).id;
  if (!pk) throw new Error(`${getTableName(table)} has no id column`);
  for (const batch of chunk(rows, BATCH_SIZE)) {
    await target
      .insert(table)
      .values(batch as never)
      .onConflictDoUpdate({ target: pk, set: excludedSet(table, ["id"]) });
  }
}

// ---------------------------------------------------------------------------
// Readers: Supabase rows → Neon insert shapes
// ---------------------------------------------------------------------------

interface Context {
  userIds: Set<string>;
  /** email → id of users already in Neon, to detect conflicting accounts. */
  emailToId: Map<string, string>;
  postIds: Set<string>;
  professionIds: Set<string>;
  skipped: Record<string, number>;
}

function skip(ctx: Context, table: string, reason: string, id: unknown) {
  ctx.skipped[table] = (ctx.skipped[table] ?? 0) + 1;
  console.warn(`  ! skip ${table} ${String(id)}: ${reason}`);
}

async function readUsers(src: Source, ctx: Context): Promise<Row[]> {
  const rows = await src`
    SELECT u.id, u.email, u.email_confirmed_at, u.created_at, u.updated_at,
           p.username, p.role
    FROM auth.users u
    LEFT JOIN public.profiles p ON p.id = u.id
    WHERE u.email IS NOT NULL
    ORDER BY u.created_at`;
  return rows.flatMap((r) => {
    const email = String(r.email).toLowerCase();
    const existingId = ctx.emailToId.get(email);
    if (existingId && existingId !== r.id) {
      skip(ctx, "user", `email ${email} already belongs to Neon user ${existingId}; delete it and re-run`, r.id);
      return [];
    }
    const username = (r.username as string | null) ?? email.split("@")[0];
    return [{
      id: r.id,
      name: username,
      email,
      emailVerified: r.email_confirmed_at != null,
      image: null,
      username,
      role: (r.role as string | null) ?? "user",
      createdAt: r.created_at,
      updatedAt: r.updated_at ?? r.created_at,
    }];
  });
}

async function readAccounts(src: Source, ctx: Context): Promise<Row[]> {
  // One credential account per user that has a password. The account id
  // reuses the user id so re-runs upsert the same row.
  const rows = await src`
    SELECT id, encrypted_password, created_at, updated_at
    FROM auth.users
    WHERE email IS NOT NULL AND encrypted_password IS NOT NULL AND encrypted_password <> ''`;
  return rows.flatMap((r) => {
    if (!ctx.userIds.has(r.id as string)) {
      skip(ctx, "account", "user not migrated", r.id);
      return [];
    }
    return [{
      id: r.id,
      accountId: r.id,
      providerId: "credential",
      userId: r.id,
      password: r.encrypted_password,
      createdAt: r.created_at,
      updatedAt: r.updated_at ?? r.created_at,
    }];
  });
}

async function readProfessions(src: Source): Promise<Row[]> {
  const rows = await src`SELECT * FROM public.professions ORDER BY created_at`;
  return rows.map((r) => ({
    id: r.id,
    slug: r.slug,
    nameEn: r.name_en,
    nameDe: r.name_de,
    category: r.category,
    description: r.description,
    iconUrl: r.icon_url,
    isActive: r.is_active,
    sortOrder: r.sort_order,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  }));
}

async function readQuestions(src: Source, ctx: Context): Promise<Row[]> {
  const rows = await src`SELECT * FROM public.questions ORDER BY created_at`;
  return rows.map((r) => ({
    id: r.id,
    questionText: r.question_text,
    optionA: r.option_a,
    optionB: r.option_b,
    optionC: r.option_c,
    optionD: r.option_d,
    correctOption: r.correct_option,
    explanation: r.explanation,
    cefrLevel: r.cefr_level,
    skillTag: r.skill_tag,
    professionId: r.profession_id && ctx.professionIds.has(r.profession_id as string)
      ? r.profession_id
      : null,
    difficultyScore: r.difficulty_score,
    isActive: r.is_active,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  }));
}

async function readVocab(src: Source, ctx: Context): Promise<Row[]> {
  const rows = await src`SELECT * FROM public.vocab_items ORDER BY created_at`;
  return rows.map((r) => ({
    id: r.id,
    professionId: r.profession_id && ctx.professionIds.has(r.profession_id as string)
      ? r.profession_id
      : null,
    wordDe: r.word_de,
    wordEn: r.word_en,
    sentenceDe: r.sentence_de,
    sentenceEn: r.sentence_en,
    pronunciationIpa: r.pronunciation_ipa,
    imageUrl: r.image_url,
    categoryTag: r.category_tag,
    sortOrder: r.sort_order,
    isActive: r.is_active,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  }));
}

async function readTestSessions(src: Source, ctx: Context): Promise<Row[]> {
  const rows = await src`SELECT * FROM public.test_sessions ORDER BY created_at`;
  return rows.map((r) => ({
    id: r.id,
    sessionToken: r.session_token,
    testType: r.test_type,
    professionId: r.profession_id && ctx.professionIds.has(r.profession_id as string)
      ? r.profession_id
      : null,
    difficultyLevel: r.difficulty_level,
    questionsJson: r.questions_json ?? [],
    answersJson: r.answers_json,
    scorePercent: toNumber(r.score_percent),
    cefrEstimate: r.cefr_estimate,
    aiSummary: r.ai_summary,
    settingsJson: r.settings_json ?? {},
    skillBreakdownJson: r.skill_breakdown_json,
    aiCacheKey: r.ai_cache_key,
    ipHash: r.ip_hash,
    completedAt: r.completed_at,
    createdAt: r.created_at,
  }));
}

async function readBlogPosts(src: Source, ctx: Context): Promise<Row[]> {
  const rows = await src`SELECT * FROM public.blog_posts ORDER BY created_at`;
  return rows.flatMap((r) => {
    if (!ctx.userIds.has(r.user_id as string)) {
      skip(ctx, "blog_posts", "author not migrated", r.id);
      return [];
    }
    return [{
      id: r.id,
      userId: r.user_id,
      title: r.title,
      slug: r.slug,
      bodyMarkdown: r.body_markdown,
      professionTag: r.profession_tag,
      levelTag: r.level_tag,
      status: r.status,
      upvotes: r.upvotes,
      viewCount: r.view_count ?? 0,
      rejectionReason: r.rejection_reason,
      createdAt: r.created_at,
      publishedAt: r.published_at,
      updatedAt: r.updated_at,
    }];
  });
}

async function readComments(src: Source, ctx: Context): Promise<Row[]> {
  const rows = await src`SELECT * FROM public.comments ORDER BY created_at`;
  return rows.flatMap((r) => {
    if (!ctx.postIds.has(r.post_id as string)) {
      skip(ctx, "comments", "post not migrated", r.id);
      return [];
    }
    if (!ctx.userIds.has(r.user_id as string)) {
      skip(ctx, "comments", "author not migrated", r.id);
      return [];
    }
    return [{
      id: r.id,
      postId: r.post_id,
      userId: r.user_id,
      body: r.body,
      createdAt: r.created_at,
    }];
  });
}

async function readUpvoteTokens(src: Source, ctx: Context): Promise<Row[]> {
  const rows = await src`SELECT * FROM public.blog_upvote_tokens`;
  return rows.flatMap((r) => {
    if (!ctx.postIds.has(r.post_id as string)) {
      skip(ctx, "blog_upvote_tokens", "post not migrated", r.post_id);
      return [];
    }
    return [{ postId: r.post_id, voterHash: r.voter_hash, createdAt: r.created_at }];
  });
}

// ---------------------------------------------------------------------------
// Orchestration
// ---------------------------------------------------------------------------

const TARGET_TABLES: Record<TableName, PgTable> = {
  user: s.user,
  account: s.account,
  professions: s.professions,
  questions: s.questions,
  vocab_items: s.vocabItems,
  test_sessions: s.testSessions,
  blog_posts: s.blogPosts,
  comments: s.comments,
  blog_upvote_tokens: s.blogUpvoteTokens,
};

async function readTable(src: Source, name: TableName, ctx: Context): Promise<Row[]> {
  switch (name) {
    case "user":
      return readUsers(src, ctx);
    case "account":
      return readAccounts(src, ctx);
    case "professions":
      return readProfessions(src);
    case "questions":
      return readQuestions(src, ctx);
    case "vocab_items":
      return readVocab(src, ctx);
    case "test_sessions":
      return readTestSessions(src, ctx);
    case "blog_posts":
      return readBlogPosts(src, ctx);
    case "comments":
      return readComments(src, ctx);
    case "blog_upvote_tokens":
      return readUpvoteTokens(src, ctx);
    default: {
      const exhaustive: never = name;
      throw new Error(`Unknown table ${String(exhaustive)}`);
    }
  }
}

/**
 * Identity rows are owned by Neon once copied: users change passwords and
 * admins change roles there. Overwriting them on a re-run would restore old
 * (possibly leaked) passwords and revoked roles, so they are insert-only.
 */
const INSERT_ONLY_TABLES: ReadonlySet<TableName> = new Set<TableName>(["user", "account"]);

async function writeTable(target: Target, name: TableName, rows: Row[]) {
  if (rows.length === 0) return;
  if (INSERT_ONLY_TABLES.has(name)) {
    for (const batch of chunk(rows, BATCH_SIZE)) {
      await target.insert(TARGET_TABLES[name]).values(batch as never).onConflictDoNothing();
    }
    return;
  }
  if (name === "blog_upvote_tokens") {
    for (const batch of chunk(rows, BATCH_SIZE)) {
      await target.insert(s.blogUpvoteTokens).values(batch as never).onConflictDoNothing();
    }
    return;
  }
  await upsertById(target, TARGET_TABLES[name], rows);
}

/** Seed FK lookup sets from what already exists in Neon (supports --table runs). */
async function loadContext(target: Target): Promise<Context> {
  const [users, posts, profs] = await Promise.all([
    target.select({ id: s.user.id, email: s.user.email }).from(s.user),
    target.select({ id: s.blogPosts.id }).from(s.blogPosts),
    target.select({ id: s.professions.id }).from(s.professions),
  ]);
  return {
    userIds: new Set(users.map((r) => r.id)),
    emailToId: new Map(users.map((r) => [r.email.toLowerCase(), r.id])),
    postIds: new Set(posts.map((r) => r.id)),
    professionIds: new Set(profs.map((r) => r.id)),
    skipped: {},
  };
}

function rememberIds(ctx: Context, name: TableName, rows: Row[]) {
  const ids = rows.map((r) => r.id as string);
  if (name === "user") ids.forEach((id) => ctx.userIds.add(id));
  if (name === "blog_posts") ids.forEach((id) => ctx.postIds.add(id));
  if (name === "professions") ids.forEach((id) => ctx.professionIds.add(id));
}

async function sourceCount(src: Source, name: TableName): Promise<number> {
  const query =
    name === "user"
      ? src`SELECT count(*)::int AS n FROM auth.users WHERE email IS NOT NULL`
      : name === "account"
        ? src`SELECT count(*)::int AS n FROM auth.users
              WHERE email IS NOT NULL AND encrypted_password IS NOT NULL AND encrypted_password <> ''`
        : src`SELECT count(*)::int AS n FROM ${src("public." + name)}`;
  const [row] = await query;
  return Number(row.n);
}

async function targetCount(target: Target, name: TableName): Promise<number> {
  const rows = await target
    .select({ n: sql<number>`count(*)::int` })
    .from(TARGET_TABLES[name]);
  return Number(rows[0]?.n ?? 0);
}

async function verify(src: Source, target: Target, tables: TableName[], ctx: Context) {
  console.log("\nVerification (source → target):");
  let ok = true;
  for (const name of tables) {
    const [a, b] = await Promise.all([sourceCount(src, name), targetCount(target, name)]);
    const expected = a - (ctx.skipped[name] ?? 0);
    // Target may legitimately hold more rows (e.g. a seeded admin, new sign-ups).
    const pass = b >= expected;
    if (!pass) ok = false;
    const note = ctx.skipped[name] ? ` (${ctx.skipped[name]} skipped)` : "";
    console.log(`  ${pass ? "✓" : "✗"} ${name.padEnd(20)} ${a} → ${b}${note}`);
  }

  if (tables.includes("blog_posts")) {
    const [[srcVotes], tgtVotes] = await Promise.all([
      src`SELECT coalesce(sum(upvotes), 0)::int AS n FROM public.blog_posts`,
      target.select({ n: sql<number>`coalesce(sum(${s.blogPosts.upvotes}), 0)::int` }).from(s.blogPosts),
    ]);
    const pass = Number(tgtVotes[0]?.n) >= Number(srcVotes.n);
    if (!pass) ok = false;
    console.log(`  ${pass ? "✓" : "✗"} ${"sum(upvotes)".padEnd(20)} ${srcVotes.n} → ${tgtVotes[0]?.n}`);
  }
  return ok;
}

async function main() {
  const src = postgres(requireEnv("SUPABASE_DB_URL"), { max: 1, prepare: false });
  const target = createDb(requireEnv("DATABASE_URL_UNPOOLED"));

  if (onlyTable && !TABLES.includes(onlyTable)) {
    console.error(`Unknown --table=${onlyTable}. One of: ${TABLES.join(", ")}`);
    process.exit(1);
  }
  const tables = onlyTable ? [onlyTable] : [...TABLES];

  console.log(`${dryRun ? "[dry run] " : ""}Migrating Supabase → Neon: ${tables.join(", ")}`);
  const ctx = await loadContext(target);

  try {
    for (const name of tables) {
      const rows = await readTable(src, name, ctx);
      if (!dryRun) await writeTable(target, name, rows);
      rememberIds(ctx, name, rows);
      console.log(`  ${dryRun ? "read " : "wrote"} ${name.padEnd(20)} ${rows.length}`);
    }

    if (dryRun) {
      console.log("\nDry run complete — nothing written.");
      return;
    }

    const ok = await verify(src, target, tables, ctx);
    if (!ok) {
      console.error("\nVerification FAILED — see ✗ rows above.");
      process.exitCode = 1;
    } else {
      console.log("\nVerification passed.");
    }
  } finally {
    await src.end();
  }
}

main().catch(exitWithError);
