/**
 * The "Say it" challenge (/challenge): long German workplace words built up
 * one piece at a time, the same way our Instagram reels do it. Learners listen
 * to each step, then record themselves saying the full word and a real
 * sentence. The browser's speech recognition hears them and we score how close
 * it was. Everything runs in the browser; nothing is sent to our server.
 */

export const CHALLENGE_PATH = "/challenge";

export interface ChainStep {
  /** The German word at this step, e.g. "Krankenhaus". */
  de: string;
  en: string;
}

export interface SayItChallenge {
  slug: string;
  word: string;
  en: string;
  trade: string;
  /** Shown as a label on the challenge card. */
  badge?: string;
  steps: readonly ChainStep[];
  sentenceDe: string;
  sentenceEn: string;
  /** Why the word matters at work, one short line. */
  context: string;
}

const step = (de: string, en: string): ChainStep => ({ de, en });

export const CHALLENGES: readonly SayItChallenge[] = [
  {
    slug: "krankenversicherungskarte",
    word: "Krankenversicherungskarte",
    en: "health insurance card",
    trade: "Nursing",
    badge: "From our reel",
    steps: [
      step("Kranken", "sick"),
      step("Krankenhaus", "hospital"),
      step("Krankenversicherung", "health insurance"),
      step("Krankenversicherungskarte", "health insurance card"),
    ],
    sentenceDe: "Haben Sie Ihre Krankenversicherungskarte dabei?",
    sentenceEn: "Do you have your health insurance card with you?",
    context: "Reception asks every patient this. The small “s” glues the words together.",
  },
  {
    slug: "arbeitsunfaehigkeitsbescheinigung",
    word: "Arbeitsunfähigkeitsbescheinigung",
    en: "sick note (doctor's certificate)",
    trade: "Every job",
    steps: [
      step("Arbeit", "work"),
      step("arbeitsunfähig", "unfit for work"),
      step("Arbeitsunfähigkeit", "incapacity for work"),
      step("Arbeitsunfähigkeitsbescheinigung", "sick note"),
    ],
    sentenceDe: "Ich brauche eine Arbeitsunfähigkeitsbescheinigung.",
    sentenceEn: "I need a sick note.",
    context: "When you are ill, your employer needs this paper. Most people just say „AU“.",
  },
  {
    slug: "blutdruckmessgeraet",
    word: "Blutdruckmessgerät",
    en: "blood pressure monitor",
    trade: "Nursing",
    steps: [
      step("Blut", "blood"),
      step("Blutdruck", "blood pressure"),
      step("Blutdruckmessgerät", "blood pressure monitor"),
    ],
    sentenceDe: "Wo ist das Blutdruckmessgerät?",
    sentenceEn: "Where is the blood pressure monitor?",
    context: "You will measure blood pressure on every shift.",
  },
  {
    slug: "haendedesinfektionsmittel",
    word: "Händedesinfektionsmittel",
    en: "hand sanitiser",
    trade: "Nursing",
    steps: [
      step("Hände", "hands"),
      step("Händedesinfektion", "hand disinfection"),
      step("Händedesinfektionsmittel", "hand sanitiser"),
    ],
    sentenceDe: "Bitte benutzen Sie das Händedesinfektionsmittel.",
    sentenceEn: "Please use the hand sanitiser.",
    context: "Hygiene rules on every ward start with this word.",
  },
  {
    slug: "verbandswechsel",
    word: "Verbandswechsel",
    en: "dressing change",
    trade: "Nursing",
    steps: [step("Verband", "bandage, dressing"), step("Verbandswechsel", "dressing change")],
    sentenceDe: "Der Verbandswechsel ist um zehn Uhr.",
    sentenceEn: "The dressing change is at ten o'clock.",
    context: "A daily task on surgical wards. The “s” joins the two words.",
  },
  {
    slug: "infusionsstaender",
    word: "Infusionsständer",
    en: "IV pole",
    trade: "Nursing",
    steps: [step("Infusion", "IV drip"), step("Infusionsständer", "IV pole")],
    sentenceDe: "Bitte bringen Sie den Infusionsständer.",
    sentenceEn: "Please bring the IV pole.",
    context: "You will hear this on your first day on any ward.",
  },
  {
    slug: "blutzuckermessgeraet",
    word: "Blutzuckermessgerät",
    en: "blood glucose meter",
    trade: "Nursing",
    steps: [
      step("Blut", "blood"),
      step("Blutzucker", "blood sugar"),
      step("Blutzuckermessgerät", "blood glucose meter"),
    ],
    sentenceDe: "Wo ist das Blutzuckermessgerät?",
    sentenceEn: "Where is the blood glucose meter?",
    context: "Diabetic patients need this before every meal.",
  },
  {
    slug: "pflegefachkraft",
    word: "Pflegefachkraft",
    en: "registered nurse",
    trade: "Nursing",
    steps: [step("Pflege", "care"), step("Pflegefachkraft", "registered nurse")],
    sentenceDe: "Ich bin Pflegefachkraft.",
    sentenceEn: "I am a registered nurse.",
    context: "Your job title in Germany. Say it with pride.",
  },
  {
    slug: "schichtuebergabe",
    word: "Schichtübergabe",
    en: "shift handover",
    trade: "Nursing",
    steps: [step("Schicht", "shift"), step("Schichtübergabe", "shift handover")],
    sentenceDe: "Die Schichtübergabe beginnt um sechs Uhr.",
    sentenceEn: "The shift handover starts at six o'clock.",
    context: "Every shift starts and ends with it.",
  },
  {
    slug: "patientenverfuegung",
    word: "Patientenverfügung",
    en: "living will",
    trade: "Nursing",
    steps: [step("Patient", "patient"), step("Patientenverfügung", "living will")],
    sentenceDe: "Hat der Patient eine Patientenverfügung?",
    sentenceEn: "Does the patient have a living will?",
    context: "Important before any emergency treatment.",
  },
  {
    slug: "notaufnahme",
    word: "Notaufnahme",
    en: "emergency room",
    trade: "Nursing",
    steps: [step("Not", "emergency"), step("Notaufnahme", "emergency room")],
    sentenceDe: "Bringen Sie ihn sofort in die Notaufnahme.",
    sentenceEn: "Take him to the emergency room straight away.",
    context: "Short word, big place. You will say it a lot.",
  },
  {
    slug: "intensivstation",
    word: "Intensivstation",
    en: "intensive care unit (ICU)",
    trade: "Nursing",
    steps: [step("Intensiv", "intensive"), step("Intensivstation", "intensive care unit")],
    sentenceDe: "Der Patient liegt auf der Intensivstation.",
    sentenceEn: "The patient is in the intensive care unit.",
    context: "Germans often just say „die Intensiv“.",
  },
  {
    slug: "rettungswagen",
    word: "Rettungswagen",
    en: "ambulance",
    trade: "Nursing",
    steps: [step("Rettung", "rescue"), step("Rettungswagen", "ambulance")],
    sentenceDe: "Rufen Sie bitte einen Rettungswagen!",
    sentenceEn: "Please call an ambulance!",
    context: "The emergency number in Germany is 112.",
  },
  {
    slug: "wiederbelebung",
    word: "Wiederbelebung",
    en: "resuscitation (CPR)",
    trade: "Nursing",
    steps: [step("wieder", "again"), step("Wiederbelebung", "resuscitation")],
    sentenceDe: "Wir beginnen sofort mit der Wiederbelebung.",
    sentenceEn: "We start resuscitation immediately.",
    context: "Literally “bringing back to life again”.",
  },
  {
    slug: "thrombosestruempfe",
    word: "Thrombosestrümpfe",
    en: "compression stockings",
    trade: "Nursing",
    steps: [step("Thrombose", "thrombosis"), step("Thrombosestrümpfe", "compression stockings")],
    sentenceDe: "Bitte ziehen Sie die Thrombosestrümpfe an.",
    sentenceEn: "Please put on the compression stockings.",
    context: "Every patient after surgery gets these.",
  },
  {
    slug: "blutentnahme",
    word: "Blutentnahme",
    en: "blood draw",
    trade: "Nursing",
    steps: [step("Blut", "blood"), step("Blutentnahme", "blood draw")],
    sentenceDe: "Die Blutentnahme ist morgen früh.",
    sentenceEn: "The blood draw is tomorrow morning.",
    context: "Usually the first job of the early shift.",
  },
  {
    slug: "fieberthermometer",
    word: "Fieberthermometer",
    en: "thermometer",
    trade: "Nursing",
    steps: [step("Fieber", "fever"), step("Fieberthermometer", "thermometer")],
    sentenceDe: "Wo ist das Fieberthermometer?",
    sentenceEn: "Where is the thermometer?",
    context: "„Fieber messen“ means to take someone's temperature.",
  },
  {
    slug: "medikamentenplan",
    word: "Medikamentenplan",
    en: "medication plan",
    trade: "Nursing",
    steps: [step("Medikament", "medicine"), step("Medikamentenplan", "medication plan")],
    sentenceDe: "Bitte prüfen Sie den Medikamentenplan.",
    sentenceEn: "Please check the medication plan.",
    context: "Always check it twice before giving medicine.",
  },
  {
    slug: "sauerstoffsaettigung",
    word: "Sauerstoffsättigung",
    en: "oxygen saturation",
    trade: "Nursing",
    steps: [step("Sauerstoff", "oxygen"), step("Sauerstoffsättigung", "oxygen saturation")],
    sentenceDe: "Die Sauerstoffsättigung ist zu niedrig.",
    sentenceEn: "The oxygen saturation is too low.",
    context: "Colleagues often shorten it to „die Sättigung“.",
  },
  {
    slug: "druckgeschwuer",
    word: "Druckgeschwür",
    en: "pressure ulcer",
    trade: "Nursing",
    steps: [step("Druck", "pressure"), step("Druckgeschwür", "pressure ulcer")],
    sentenceDe: "Wir müssen ein Druckgeschwür vermeiden.",
    sentenceEn: "We must prevent a pressure ulcer.",
    context: "Also called „Dekubitus“ in medical German.",
  },
  {
    slug: "bettpfanne",
    word: "Bettpfanne",
    en: "bedpan",
    trade: "Nursing",
    steps: [step("Bett", "bed"), step("Bettpfanne", "bedpan")],
    sentenceDe: "Brauchen Sie die Bettpfanne?",
    sentenceEn: "Do you need the bedpan?",
    context: "Literally a “bed pan”. Easy to remember!",
  },
  {
    slug: "aufnahmegespraech",
    word: "Aufnahmegespräch",
    en: "admission interview",
    trade: "Nursing",
    steps: [step("Aufnahme", "admission"), step("Aufnahmegespräch", "admission interview")],
    sentenceDe: "Das Aufnahmegespräch dauert zwanzig Minuten.",
    sentenceEn: "The admission interview takes twenty minutes.",
    context: "Every new patient has one with a nurse.",
  },
  {
    slug: "entlassungsbrief",
    word: "Entlassungsbrief",
    en: "discharge letter",
    trade: "Nursing",
    steps: [step("Entlassung", "discharge"), step("Entlassungsbrief", "discharge letter")],
    sentenceDe: "Der Entlassungsbrief ist fertig.",
    sentenceEn: "The discharge letter is ready.",
    context: "The patient takes it to their family doctor.",
  },
  {
    slug: "anerkennungsverfahren",
    word: "Anerkennungsverfahren",
    en: "recognition process (for your degree)",
    trade: "Moving to Germany",
    steps: [step("Anerkennung", "recognition"), step("Anerkennungsverfahren", "recognition process")],
    sentenceDe: "Mein Anerkennungsverfahren dauert noch drei Monate.",
    sentenceEn: "My recognition process will take three more months.",
    context: "Every foreign nurse goes through it before working fully in Germany.",
  },
  {
    slug: "aufenthaltserlaubnis",
    word: "Aufenthaltserlaubnis",
    en: "residence permit",
    trade: "Moving to Germany",
    steps: [step("Aufenthalt", "stay"), step("Aufenthaltserlaubnis", "residence permit")],
    sentenceDe: "Meine Aufenthaltserlaubnis ist noch zwei Jahre gültig.",
    sentenceEn: "My residence permit is valid for two more years.",
    context: "You will need it at the Ausländerbehörde (immigration office).",
  },
  {
    slug: "sozialversicherungsnummer",
    word: "Sozialversicherungsnummer",
    en: "social security number",
    trade: "Moving to Germany",
    steps: [
      step("sozial", "social"),
      step("Sozialversicherung", "social insurance"),
      step("Sozialversicherungsnummer", "social security number"),
    ],
    sentenceDe: "Wie ist Ihre Sozialversicherungsnummer?",
    sentenceEn: "What is your social security number?",
    context: "Your employer asks for it on your first day.",
  },
];

export function challengePath(slug: string): string {
  return `${CHALLENGE_PATH}/${slug}`;
}

export function findChallenge(slug: string): SayItChallenge | undefined {
  return CHALLENGES.find((c) => c.slug === slug);
}

/**
 * Lower-cases and keeps letters only, so "Krankenversicherungs-Karte",
 * "krankenversicherungs karte" and "Krankenversicherungskarte." all match.
 * ß and umlauts are folded because recognisers spell them inconsistently.
 */
export function normalizeSpeech(text: string): string {
  return text
    .toLowerCase()
    .replace(/ß/g, "ss")
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/[^a-z]/g, "");
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[b.length];
}

/** How close what was heard is to the target, 0–100. */
export function speechScore(target: string, heard: string): number {
  const a = normalizeSpeech(target);
  const b = normalizeSpeech(heard);
  if (!a || !b) return 0;
  const distance = levenshtein(a, b);
  return Math.max(0, Math.round((1 - distance / Math.max(a.length, b.length)) * 100));
}

/** Best score across the recogniser's alternatives, with the text it heard. */
/**
 * Everything the recogniser might have meant, from all the results of one
 * listening session (each result is a list of alternatives). The joined text
 * covers speech with pauses in it; single results cover browsers that repeat
 * the whole utterance in every result.
 */
export function recognitionCandidates(results: readonly (readonly string[])[]): string[] {
  const clean = results.map((alts) => alts.map((a) => a.trim()).filter(Boolean)).filter((alts) => alts.length > 0);
  const joined = clean.map((alts) => alts[0]).join(" ");
  const out = [joined, ...clean.flat()];
  return [...new Set(out.filter(Boolean))];
}

export function bestAttempt(target: string, alternatives: readonly string[]): { score: number; heard: string } {
  let best = { score: 0, heard: alternatives[0] ?? "" };
  for (const heard of alternatives) {
    const score = speechScore(target, heard);
    if (score > best.score) best = { score, heard };
  }
  return best;
}

export function scoreVerdict(score: number): { title: string; note: string } {
  if (score >= 90)
    return {
      title: "Perfekt! 🎉",
      note: "A German colleague would understand you straight away.",
    };
  if (score >= 75)
    return {
      title: "Sehr gut! 👏",
      note: "Very close. Listen once more and try again for 90+.",
    };
  if (score >= 50)
    return {
      title: "Fast! 💪",
      note: "Nearly there. Go step by step, then say it slowly.",
    };
  return {
    title: "Noch einmal! 🔁",
    note: "Listen to each step, then try again a little slower.",
  };
}

export function shareChallengeText(challenge: SayItChallenge, score: number, url: string): string {
  return `I scored ${score}% saying „${challenge.word}“ (${challenge.en}) in the WortSchicht German challenge 🇩🇪 Can you beat me? ${url}`;
}

/**
 * Splits step `upTo` into the pieces earlier steps contributed, e.g.
 * Krankenversicherung → [Kranken (step 0), versicherung (step 2)]. Steps that
 * are a side branch (Krankenhaus) are skipped because the word doesn't start
 * with them. Used to colour each piece and to wrap long words between pieces.
 */
export function stepPieces(steps: readonly ChainStep[], upTo: number): { text: string; step: number }[] {
  const target = steps[upTo].de;
  const pieces: { text: string; step: number }[] = [];
  let covered = 0;
  for (let i = 0; i <= upTo; i++) {
    const de = steps[i].de;
    if (de.length > covered && target.toLowerCase().startsWith(de.toLowerCase())) {
      pieces.push({ text: target.slice(covered, de.length), step: i });
      covered = de.length;
    }
  }
  if (covered < target.length) pieces.push({ text: target.slice(covered), step: upTo });
  // The linking “s” (Fugen-s) belongs to the piece before: Versicherungs|karte, not Versicherung|skarte.
  // Pieces that really start with st/sp/sch are left alone.
  for (let i = 1; i < pieces.length; i++) {
    const text = pieces[i].text;
    if (text.length > 1 && text[0] === "s" && !/^s(t|p|ch)/.test(text)) {
      pieces[i - 1] = { ...pieces[i - 1], text: pieces[i - 1].text + "s" };
      pieces[i] = { ...pieces[i], text: text.slice(1) };
    }
  }
  return pieces;
}

/** The full word split where its steps join, so long words wrap at a sensible place. */
export function wordPieces(challenge: SayItChallenge): string[] {
  return stepPieces(challenge.steps, challenge.steps.length - 1).map((p) => p.text);
}

/** Whole days since 1970-01-01 for a local yyyy-mm-dd key, the same in every timezone. */
function dayNumberOf(key: string): number {
  return Math.floor(Date.parse(`${key}T00:00:00Z`) / 86_400_000);
}

/**
 * The challenge for a day (local yyyy-mm-dd). Goes through every word once
 * before repeating, and everyone gets the same word on the same date.
 */
export function challengeOfTheDay(key: string): SayItChallenge {
  const n = CHALLENGES.length;
  return CHALLENGES[((dayNumberOf(key) % n) + n) % n];
}
