#!/usr/bin/env npx tsx
/**
 * Imports the legacy TypeScript learning content (grammar, stories, challenges,
 * roadmap, mock exams) into the content tables. One transaction: it all lands
 * or nothing does.
 *
 * Default: inserts only what is missing (matched by slug / key), so re-running
 * never overwrites edits made in the admin panel.
 *
 * Usage:
 *   pnpm import:content --dry-run     # do everything, report, then roll back
 *   pnpm import:content               # insert missing content
 *   pnpm import:content --overwrite   # replace existing rows with the legacy files (destroys admin edits)
 *
 * Connects with DATABASE_URL_UNPOOLED (direct) or DATABASE_URL.
 */
import { exitWithError } from "./_bootstrap";
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import { and, eq, inArray } from "drizzle-orm";
import * as s from "../db/schema";
import { buildLegacyContent, type ExerciseSeed } from "./content/legacy";

const args = new Set(process.argv.slice(2));
const DRY_RUN = args.has("--dry-run");
const OVERWRITE = args.has("--overwrite");

class DryRunRollback extends Error {}

type Tx = Parameters<Parameters<ReturnType<typeof drizzle>["transaction"]>[0]>[0];
type Counts = Record<string, { inserted: number; updated: number; skipped: number }>;

const counts: Counts = {};
function tally(kind: string, outcome: "inserted" | "updated" | "skipped") {
  counts[kind] ??= { inserted: 0, updated: 0, skipped: 0 };
  counts[kind][outcome] += 1;
}

type ExerciseOwner = { lessonId: string } | { storyId: string } | { examPartId: string };

async function insertExercises(tx: Tx, owner: ExerciseOwner, exercises: ExerciseSeed[]) {
  if (exercises.length === 0) return;
  await tx.insert(s.exercises).values(
    exercises.map((e) => ({
      ...owner,
      groupIndex: e.groupIndex,
      prompt: e.prompt,
      optionsJson: e.options,
      correctIndex: e.correctIndex,
      explanation: e.explanation,
      sortOrder: e.sortOrder,
    }))
  );
}

/**
 * Inserts a row if its natural key is free. With --overwrite, updates it
 * instead. Returns the id and whether children must be (re)written.
 */
async function upsert<T extends { id: string }>(
  kind: string,
  insert: () => Promise<T[]>,
  findExisting: () => Promise<T[]>,
  update: (id: string) => Promise<unknown>
): Promise<{ id: string; writeChildren: boolean }> {
  const [inserted] = await insert();
  if (inserted) {
    tally(kind, "inserted");
    return { id: inserted.id, writeChildren: true };
  }
  const [existing] = await findExisting();
  if (!existing) throw new Error(`${kind}: insert was skipped but no existing row was found`);
  if (!OVERWRITE) {
    tally(kind, "skipped");
    return { id: existing.id, writeChildren: false };
  }
  await update(existing.id);
  tally(kind, "updated");
  return { id: existing.id, writeChildren: true };
}

async function importAll(tx: Tx) {
  const seed = buildLegacyContent();
  const now = new Date();
  const published = { status: "published" as const, publishedAt: now };

  // ── Lessons ──
  const lessonIds = new Map<string, string>();
  for (const l of seed.lessons) {
    const values = {
      slug: l.slug,
      level: l.level,
      title: l.title,
      question: l.question,
      summary: l.summary,
      bodyJson: l.body,
      sortOrder: l.sortOrder,
    };
    const { id, writeChildren } = await upsert(
      "lessons",
      () => tx.insert(s.lessons).values({ ...values, ...published }).onConflictDoNothing({ target: s.lessons.slug }).returning({ id: s.lessons.id }),
      () => tx.select({ id: s.lessons.id }).from(s.lessons).where(eq(s.lessons.slug, l.slug)),
      (rowId) => tx.update(s.lessons).set(values).where(eq(s.lessons.id, rowId))
    );
    lessonIds.set(l.slug, id);
    if (writeChildren) {
      await tx.delete(s.exercises).where(eq(s.exercises.lessonId, id));
      await insertExercises(tx, { lessonId: id }, l.exercises);
    }
  }

  // ── Stories (need professions to exist) ──
  const professionSlugs = [...new Set([...seed.stories, ...seed.storyIntros].map((x) => x.professionSlug))];
  const professionRows = await tx
    .select({ id: s.professions.id, slug: s.professions.slug })
    .from(s.professions)
    .where(inArray(s.professions.slug, professionSlugs));
  const professionIds = new Map(professionRows.map((p) => [p.slug, p.id]));
  const missing = professionSlugs.filter((slug) => !professionIds.has(slug));
  if (missing.length > 0) {
    throw new Error(`Stories reference professions that don't exist in the database: ${missing.join(", ")}`);
  }
  const professionId = (slug: string) => {
    const id = professionIds.get(slug);
    if (!id) throw new Error(`Unknown profession ${slug}`);
    return id;
  };

  for (const intro of seed.storyIntros) {
    const key = { kind: intro.kind, professionId: professionId(intro.professionSlug) };
    await upsert(
      "story_intros",
      async () => {
        const rows = await tx.insert(s.storyIntros).values({ ...key, intro: intro.intro }).onConflictDoNothing().returning({ kind: s.storyIntros.kind });
        return rows.map(() => ({ id: `${key.kind}:${key.professionId}` }));
      },
      async () => [{ id: `${key.kind}:${key.professionId}` }],
      () =>
        tx
          .update(s.storyIntros)
          .set({ intro: intro.intro })
          .where(and(eq(s.storyIntros.kind, key.kind), eq(s.storyIntros.professionId, key.professionId)))
    );
  }

  for (const st of seed.stories) {
    const pid = professionId(st.professionSlug);
    const values = {
      level: st.level,
      title: st.title,
      titleEn: st.titleEn,
      textDe: st.textDe,
      textEn: st.textEn,
      keyWordsJson: st.keyWords,
      sortOrder: st.sortOrder,
    };
    const match = and(eq(s.stories.kind, st.kind), eq(s.stories.professionId, pid), eq(s.stories.slug, st.slug));
    const { id, writeChildren } = await upsert(
      `stories_${st.kind}`,
      () =>
        tx
          .insert(s.stories)
          .values({ kind: st.kind, professionId: pid, slug: st.slug, ...values, ...published })
          .onConflictDoNothing({ target: [s.stories.kind, s.stories.professionId, s.stories.slug] })
          .returning({ id: s.stories.id }),
      () => tx.select({ id: s.stories.id }).from(s.stories).where(match),
      (rowId) => tx.update(s.stories).set(values).where(eq(s.stories.id, rowId))
    );
    if (writeChildren) {
      await tx.delete(s.exercises).where(eq(s.exercises.storyId, id));
      await insertExercises(tx, { storyId: id }, st.exercises);
    }
  }

  // ── Say-it challenges ──
  for (const c of seed.challenges) {
    const values = {
      word: c.word,
      translation: c.translation,
      trade: c.trade,
      badge: c.badge,
      stepsJson: c.steps,
      sentenceDe: c.sentenceDe,
      sentenceEn: c.sentenceEn,
      context: c.context,
      sortOrder: c.sortOrder,
    };
    await upsert(
      "say_it_challenges",
      () => tx.insert(s.sayItChallenges).values({ slug: c.slug, ...values, ...published }).onConflictDoNothing({ target: s.sayItChallenges.slug }).returning({ id: s.sayItChallenges.id }),
      () => tx.select({ id: s.sayItChallenges.id }).from(s.sayItChallenges).where(eq(s.sayItChallenges.slug, c.slug)),
      (rowId) => tx.update(s.sayItChallenges).set(values).where(eq(s.sayItChallenges.id, rowId))
    );
  }

  // ── Roadmap ──
  for (const level of seed.roadmap) {
    const values = {
      name: level.name,
      tagline: level.tagline,
      color: level.color,
      hoursMin: level.hoursMin,
      hoursMax: level.hoursMax,
      canDoJson: level.canDo,
      examsJson: level.exams,
      toolsJson: level.tools,
      sortOrder: level.sortOrder,
    };
    await upsert(
      "roadmap_levels",
      async () => {
        const rows = await tx.insert(s.roadmapLevels).values({ level: level.level, ...values }).onConflictDoNothing().returning({ level: s.roadmapLevels.level });
        return rows.map((r) => ({ id: r.level }));
      },
      async () => [{ id: level.level }],
      () => tx.update(s.roadmapLevels).set(values).where(eq(s.roadmapLevels.level, level.level))
    );
    for (const item of level.items) {
      const itemValues = {
        level: level.level,
        kind: item.kind,
        title: item.title,
        lessonId: item.lessonSlug ? (lessonIds.get(item.lessonSlug) ?? null) : null,
        sortOrder: item.sortOrder,
      };
      await upsert(
        "roadmap_items",
        () => tx.insert(s.roadmapItems).values({ key: item.key, ...itemValues }).onConflictDoNothing({ target: s.roadmapItems.key }).returning({ id: s.roadmapItems.id }),
        () => tx.select({ id: s.roadmapItems.id }).from(s.roadmapItems).where(eq(s.roadmapItems.key, item.key)),
        (rowId) => tx.update(s.roadmapItems).set(itemValues).where(eq(s.roadmapItems.id, rowId))
      );
    }
  }

  // ── Mock exams (sections, parts and their questions are written as one tree) ──
  for (const mock of seed.mockExams) {
    const values = {
      level: mock.level,
      title: mock.title,
      description: mock.description,
      passPercent: mock.passPercent,
      sortOrder: mock.sortOrder,
    };
    const { id: mockId, writeChildren } = await upsert(
      "mock_exams",
      () => tx.insert(s.mockExams).values({ slug: mock.slug, ...values, ...published }).onConflictDoNothing({ target: s.mockExams.slug }).returning({ id: s.mockExams.id }),
      () => tx.select({ id: s.mockExams.id }).from(s.mockExams).where(eq(s.mockExams.slug, mock.slug)),
      (rowId) => tx.update(s.mockExams).set(values).where(eq(s.mockExams.id, rowId))
    );
    if (!writeChildren) continue;
    // Cascades to parts and their exercises.
    await tx.delete(s.examSections).where(eq(s.examSections.mockExamId, mockId));
    for (const section of mock.sections) {
      const [sectionRow] = await tx
        .insert(s.examSections)
        .values({
          mockExamId: mockId,
          section: section.section,
          title: section.title,
          titleDe: section.titleDe,
          minutes: section.minutes,
          sortOrder: section.sortOrder,
          writingTasksJson: section.writingTasks,
        })
        .returning({ id: s.examSections.id });
      for (const part of section.parts) {
        const [partRow] = await tx
          .insert(s.examParts)
          .values({
            examSectionId: sectionRow.id,
            title: part.title,
            instructions: part.instructions,
            groupsJson: part.groups,
            sortOrder: part.sortOrder,
          })
          .returning({ id: s.examParts.id });
        await insertExercises(tx, { examPartId: partRow.id }, part.exercises);
      }
    }
  }
}

async function main() {
  const url = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL_UNPOOLED (or DATABASE_URL) is required");
  const client = postgres(url, { max: 1, prepare: false });
  const db = drizzle({ client });
  const host = new URL(url).hostname;
  console.info(`Importing content into ${host}${DRY_RUN ? " (dry run: will roll back)" : ""}${OVERWRITE ? " with --overwrite" : ""}`);

  try {
    await db.transaction(async (tx) => {
      await importAll(tx);
      if (DRY_RUN) throw new DryRunRollback();
    });
  } catch (error) {
    if (!(error instanceof DryRunRollback)) throw error;
  } finally {
    await client.end();
  }

  console.table(counts);
  console.info(DRY_RUN ? "Dry run: nothing was saved." : "Done.");
}

main().catch(exitWithError);
