import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { DIFFICULTY_CEFR } from "@/lib/public/test-config";
import type {
  QuestionSnapshot,
  TestSettings,
} from "@/lib/public/test-types";
import type { QuestionRow } from "@/lib/admin/services/mappers";

type SamplingRow = Pick<
  QuestionRow,
  | "id"
  | "question_text"
  | "option_a"
  | "option_b"
  | "option_c"
  | "option_d"
  | "correct_option"
  | "explanation"
  | "cefr_level"
  | "skill_tag"
>;

const SAMPLING_SELECT =
  "id, question_text, option_a, option_b, option_c, option_d, correct_option, explanation, cefr_level, skill_tag";

function toSnapshot(row: SamplingRow): QuestionSnapshot {
  return {
    id: row.id,
    questionText: row.question_text,
    optionA: row.option_a,
    optionB: row.option_b,
    optionC: row.option_c,
    optionD: row.option_d,
    correctOption: row.correct_option as QuestionSnapshot["correctOption"],
    explanation: row.explanation ?? "",
    cefrLevel: row.cefr_level,
    skillTag: row.skill_tag,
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
 * Sample active questions for a session using a service-role client (so the
 * answer key never travels to the browser). General tests draw from
 * profession_id IS NULL; profession tests draw from the given profession id.
 */
export async function sampleQuestions(
  admin: SupabaseClient,
  settings: TestSettings,
  professionId: string | null
): Promise<SampleResult> {
  const levels = DIFFICULTY_CEFR[settings.difficulty];

  let query = admin
    .from("questions")
    .select(SAMPLING_SELECT)
    .eq("is_active", true)
    .in("cefr_level", levels);

  if (settings.testType === "general") {
    query = query.is("profession_id", null);
  } else if (professionId) {
    query = query.eq("profession_id", professionId);
  }

  if (settings.skillFocus !== "all") {
    query = query.eq("skill_tag", settings.skillFocus);
  }

  const { data, error } = await query;
  if (error) {
    throw new Error(`Failed to sample questions: ${error.message}`);
  }

  const pool = (data ?? []).map((row) => toSnapshot(row as SamplingRow));
  return {
    questions: balancedSample(pool, settings.questionCount),
    available: pool.length,
  };
}
