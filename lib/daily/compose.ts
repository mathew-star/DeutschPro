import {
  ARTICLES,
  DAILY_SET_SIZE,
  type Article,
  type DailyQuestionSnapshot,
  type DailyWordSnapshot,
} from "@/lib/daily/schemas";

/**
 * Builds one day's set (word of the day + questions) for one track from the
 * candidate pools. Pure and deterministic for a given RNG, so it's tested
 * without a database.
 *
 * No-repeat rule: every candidate has a "distance", the number of days to the
 * nearest other set on this track that used it (past or future). The composer
 * always takes the candidates with the largest distance (never used = ∞),
 * breaking ties at random. Nothing is reused while unused items exist, and
 * nothing appears two days running while the pool holds at least twice what a
 * day needs.
 */

export const AUTHORED_PER_DAY = 2;
const DER_DIE_DAS_HREF = "/grammar/der-die-das";

export const itemKey = {
  word: (vocabId: string) => `w:${vocabId}`,
  vocab: (vocabId: string) => `v:${vocabId}`,
  authored: (questionId: string) => `q:${questionId}`,
  grammar: (exerciseId: string) => `g:${exerciseId}`,
} as const;

export interface WordCandidate {
  id: string;
  article: Article;
  noun: string;
  en: string;
  sentenceDe: string;
  sentenceEn: string;
  ipa: string | null;
}

export interface AuthoredCandidate {
  id: string;
  kind: "vocabulary" | "grammar" | "situation";
  prompt: string;
  hint: string | null;
  options: string[];
  correctIndex: number;
  explanation: string;
  /** Only shown on this day when set. */
  scheduledFor: string | null;
  /** Written for this profession (preferred over General questions). */
  trackSpecific: boolean;
}

export interface GrammarCandidate {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  lessonSlug: string;
  lessonTitle: string;
}

export interface ComposeInput {
  day: string;
  words: readonly WordCandidate[];
  authored: readonly AuthoredCandidate[];
  grammar: readonly GrammarCandidate[];
  /** Item key → days to the nearest other set on this track that used it. */
  distance: ReadonlyMap<string, number>;
  size?: number;
}

export interface ComposedSet {
  word: DailyWordSnapshot | null;
  questions: DailyQuestionSnapshot[];
  itemKeys: string[];
}

/** "die Spritze" → { article: "die", noun: "Spritze" }; null for verbs, phrases and "der/die …". */
export function parseNoun(wordDe: string): { article: Article; noun: string } | null {
  const match = /^(der|die|das) (\S+(?: \S+)?)$/.exec(wordDe.trim());
  if (!match) return null;
  const article = ARTICLES.find((a) => a === match[1]);
  return article ? { article, noun: match[2] } : null;
}

/** Fisher–Yates with an injected RNG. */
export function shuffle<T>(items: readonly T[], rand: () => number): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** The `n` least recently used items, ties in random order. */
export function freshest<T>(
  items: readonly T[],
  keyOf: (item: T) => string,
  distance: ReadonlyMap<string, number>,
  n: number,
  rand: () => number
): T[] {
  if (n <= 0) return [];
  return items
    .map((item) => ({ item, d: distance.get(keyOf(item)) ?? Infinity, tie: rand() }))
    .sort((a, b) => (a.d === b.d ? a.tie - b.tie : b.d - a.d))
    .slice(0, n)
    .map((x) => x.item);
}

const label = (w: { article: Article; noun: string }) => `${w.article} ${w.noun}`;

function articleQuestion(w: WordCandidate): DailyQuestionSnapshot {
  return {
    key: itemKey.vocab(w.id),
    kind: "article",
    label: "der, die or das?",
    prompt: `___ ${w.noun}`,
    hint: w.en,
    promptIsGerman: true,
    options: [...ARTICLES],
    correctIndex: ARTICLES.indexOf(w.article),
    explanation: `It's **${label(w)}**. ${w.sentenceDe}`,
    learnMore: { label: "der, die, das guide", href: DER_DIE_DAS_HREF },
  };
}

function meaningQuestion(
  target: WordCandidate,
  others: readonly WordCandidate[],
  rand: () => number
): DailyQuestionSnapshot | null {
  const seen = new Set([target.en.toLowerCase()]);
  const distractors: WordCandidate[] = [];
  for (const w of shuffle(others, rand)) {
    const en = w.en.toLowerCase();
    if (seen.has(en)) continue;
    seen.add(en);
    distractors.push(w);
    if (distractors.length === 3) break;
  }
  if (distractors.length < 3) return null;
  const options = shuffle([target, ...distractors], rand);
  return {
    key: itemKey.vocab(target.id),
    kind: "meaning",
    label: "Meaning",
    prompt: `What does „${label(target)}“ mean?`,
    hint: null,
    promptIsGerman: false,
    options: options.map((w) => w.en),
    correctIndex: options.indexOf(target),
    explanation: `${target.sentenceDe} (${target.sentenceEn})`,
    learnMore: null,
  };
}

const AUTHORED_LABEL: Record<AuthoredCandidate["kind"], string> = {
  vocabulary: "Words for work",
  grammar: "Grammar",
  situation: "At work",
};

function authoredQuestion(q: AuthoredCandidate): DailyQuestionSnapshot {
  return {
    key: itemKey.authored(q.id),
    kind: "authored",
    label: AUTHORED_LABEL[q.kind],
    prompt: q.prompt,
    hint: q.hint,
    promptIsGerman: true,
    options: [...q.options],
    correctIndex: q.correctIndex,
    explanation: q.explanation,
    learnMore: null,
  };
}

function grammarQuestion(g: GrammarCandidate): DailyQuestionSnapshot {
  return {
    key: itemKey.grammar(g.id),
    kind: "grammar",
    label: "Grammar",
    prompt: g.prompt,
    hint: null,
    promptIsGerman: true,
    options: [...g.options],
    correctIndex: g.correctIndex,
    explanation: g.explanation,
    learnMore: { label: g.lessonTitle, href: `/grammar/${g.lessonSlug}` },
  };
}

export function composeDailySet(input: ComposeInput, rand: () => number): ComposedSet {
  const size = input.size ?? DAILY_SET_SIZE;
  const { distance } = input;

  const [word] = freshest(input.words, (w) => itemKey.word(w.id), distance, 1, rand);
  const wordPool = input.words.filter((w) => w !== word);

  // Admin questions pinned to this day always come first; others rotate.
  const pinned = input.authored
    .filter((q) => q.scheduledFor === input.day)
    .sort((a, b) => Number(b.trackSpecific) - Number(a.trackSpecific))
    .slice(0, size);
  const unpinned = input.authored.filter((q) => q.scheduledFor === null);
  const authoredKey = (q: AuthoredCandidate) => itemKey.authored(q.id);
  const pickAuthored = (n: number, exclude: ReadonlySet<AuthoredCandidate>) => {
    const pool = unpinned.filter((q) => !exclude.has(q));
    const own = freshest(pool.filter((q) => q.trackSpecific), authoredKey, distance, n, rand);
    const general = freshest(pool.filter((q) => !q.trackSpecific), authoredKey, distance, n - own.length, rand);
    return [...own, ...general];
  };

  const authored = [...pinned, ...pickAuthored(Math.max(0, AUTHORED_PER_DAY - pinned.length), new Set(pinned))];
  let free = size - authored.length;

  const grammar = freshest(input.grammar, (g) => itemKey.grammar(g.id), distance, Math.min(1, free), rand);
  free -= grammar.length;

  // One meaning question when there's room for it and enough words for distractors.
  const vocab = freshest(wordPool, (w) => itemKey.vocab(w.id), distance, free, rand);
  const wantMeaning = free >= 2 && wordPool.length >= 4;
  const meaningTarget = wantMeaning ? vocab[0] : undefined;
  const articleWords = wantMeaning ? vocab.slice(1) : vocab;
  const meaning = meaningTarget
    ? meaningQuestion(meaningTarget, wordPool.filter((w) => w !== meaningTarget), rand)
    : null;
  // Without distractors the meaning slot becomes another article question.
  const articles = [...articleWords, ...(meaningTarget && !meaning ? [meaningTarget] : [])].map(articleQuestion);

  const questions: DailyQuestionSnapshot[] = [
    ...articles,
    ...(meaning ? [meaning] : []),
    ...authored.map(authoredQuestion),
    ...grammar.map(grammarQuestion),
  ];

  // A short vocabulary pool: top up with more admin and grammar questions.
  if (questions.length < size) {
    const used = new Set(authored);
    for (const q of pickAuthored(size - questions.length, used)) questions.push(authoredQuestion(q));
  }
  if (questions.length < size) {
    const taken = new Set(grammar);
    const more = freshest(input.grammar.filter((g) => !taken.has(g)), (g) => itemKey.grammar(g.id), distance, size - questions.length, rand);
    for (const g of more) questions.push(grammarQuestion(g));
  }

  const itemKeys = [...(word ? [itemKey.word(word.id)] : []), ...questions.map((q) => q.key)];

  return {
    word: word
      ? {
          vocabItemId: word.id,
          article: word.article,
          noun: word.noun,
          en: word.en,
          sentenceDe: word.sentenceDe,
          sentenceEn: word.sentenceEn,
          ipa: word.ipa,
        }
      : null,
    questions,
    itemKeys,
  };
}

/**
 * Days from `day` to the nearest other set using each key. `sets` are the
 * track's sets around the day (both directions); the day itself is skipped.
 */
export function usageDistances(
  day: number,
  sets: readonly { day: number; itemKeys: readonly string[] }[]
): Map<string, number> {
  const out = new Map<string, number>();
  for (const set of sets) {
    const d = Math.abs(set.day - day);
    if (d === 0) continue;
    for (const key of set.itemKeys) {
      const prev = out.get(key);
      if (prev === undefined || d < prev) out.set(key, d);
    }
  }
  return out;
}

/** mulberry32: a small seeded RNG for tests and reproducible shuffles. */
export function seededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
