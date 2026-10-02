/** `%`/`_` are wildcards in LIKE; escape them so user search is literal. */
export function escapeLike(value: string): string {
  return value.replace(/[\\%_]/g, (c) => `\\${c}`);
}
