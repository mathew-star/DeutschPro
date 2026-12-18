export type TestShortcut = { type: "select"; option: number } | { type: "next" } | { type: "previous" };

/** Native controls own their keys; global shortcuts must never submit a focused button. */
export function testShortcut(key: string, interactive: boolean, modified: boolean): TestShortcut | null {
  if (interactive || modified) return null;
  if (/^[1-4]$/.test(key)) return { type: "select", option: Number(key) - 1 };
  if (key === "Enter" || key === "ArrowRight") return { type: "next" };
  if (key === "ArrowLeft") return { type: "previous" };
  return null;
}
