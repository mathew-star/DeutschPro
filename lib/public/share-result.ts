/** Text used when a learner shares their result link. */
export function shareResultText(opts: {
  cefr: string;
  scorePercent: number;
  professionName: string | null;
}): string {
  const test = opts.professionName ? `the ${opts.professionName} German test` : "the general German test";
  return `I reached level ${opts.cefr} (${opts.scorePercent}%) in ${test} on DeutschPro. Free, no sign-up. Test your German:`;
}
