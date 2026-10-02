import "server-only";
import { listSamplingPool } from "@/db/queries/tests";
import { DIFFICULTY_CEFR } from "@/lib/public/test-config";
import type {
  QuestionSnapshot,
  TestSettings,
} from "@/lib/public/test-types";

type SamplingRow = Awaited<ReturnType<typeof listSamplingPool>>[number];

function toSnapshot(row: SamplingRow): QuestionSnapshot {
  return {
    id: row.id,
    questionText: row.questionText,
    optionA: row.optionA,
    optionB: row.optionB,
    optionC: row.optionC,
    optionD: row.optionD,
    correctOption: row.correctOption as QuestionSnapshot["correctOption"],
    explanation: row.explanation ?? "",
    cefrLevel: row.cefrLevel,
    skillTag: row.skillTag,
  };
}

/** Fisher–Yates shuffle (mutates and returns the array). */
function shuffle<T>(items: T[]): T[] {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

/**
 * Pick `count` questions, spreading them across skills as evenly as the pool
 * allows. Questions are shuffled within each skill, then drawn round-robin so a
 * test isn't dominated by a single skill, and finally shuffled again so skill
 * order isn't predictable.
 */
function balancedSample(
  pool: QuestionSnapshot[],
  count: number
): QuestionSnapshot[] {
  if (pool.length <= count) return shuffle([...pool]);

  const bySkill = new Map<string, QuestionSnapshot[]>();
  for (const q of pool) {
    const bucket = bySkill.get(q.skillTag) ?? [];
    bucket.push(q);
    bySkill.set(q.skillTag, bucket);
  }
  for (const bucket of bySkill.values()) shuffle(bucket);

  const skillQueues = shuffle(Array.from(bySkill.values()));
  const picked: QuestionSnapshot[] = [];

  while (picked.length < count) {
    let drewSomething = false;
    for (const queue of skillQueues) {
      if (picked.length >= count) break;
      const next = queue.shift();
      if (next) {
        picked.push(next);
        drewSomething = true;
      }
    }
    if (!drewSomething) break;
  }

  return shuffle(picked);
}

export interface SampleResult {
  questions: QuestionSnapshot[];
  /** Total active questions available for the chosen filters (before slicing). */
  available: number;
}

/**
 * Sample active questions for a session (server-side, so the answer key never
 * travels to the browser). General tests draw from profession_id IS NULL;
 * profession tests draw from the given profession id.
 */
export async function sampleQuestions(
  settings: TestSettings,
  professionId: string | null
): Promise<SampleResult> {
  const rows = await listSamplingPool({
    testType: settings.testType,
    professionId,
    levels: DIFFICULTY_CEFR[settings.difficulty],
    skill: settings.skillFocus === "all" ? null : settings.skillFocus,
  });

  const pool = rows.map(toSnapshot);
  return {
    questions: balancedSample(pool, settings.questionCount),
    available: pool.length,
  };
}
