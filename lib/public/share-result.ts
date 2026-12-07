/** Text used when a learner shares their result link. */
export function shareResultText(opts: {
  cefr: string;
  scorePercent: number;
  professionName: string | null;
  levelSuffix?: string;
}): string {
  const test = opts.professionName ? `the ${opts.professionName} German test` : "the general German test";
  const level = opts.levelSuffix ? `${opts.cefr} ${opts.levelSuffix}` : opts.cefr;
  return `I reached level ${level} (${opts.scorePercent}%) in ${test} on WortSchicht. Free, no sign-up. Test your German:`;
}
