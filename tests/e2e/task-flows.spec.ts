import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("**/api/auth/get-session", (route) => route.fulfill({ json: null }));
});

test("setup retains choices after a network failure", async ({ page }) => {
  await page.goto("/ui-fixtures", { waitUntil: "networkidle" });
  const start = page.getByRole("button", { name: "Start test", exact: true });
  if ((page.viewportSize()?.width ?? 1280) <= 832) await expect(start).toBeInViewport();
  else await expect(start).toBeVisible();
  await page.locator("summary").filter({ hasText: "Timer & skill focus" }).click();
  await page.getByText("No timer", { exact: true }).click();
  await page.route("**/api/test/start", (route) => route.abort());
  await page.getByRole("button", { name: "Start test", exact: true }).click();
  await expect(page.locator("main").getByRole("alert")).toContainText("Check your connection");
  await expect(page.getByRole("radio", { name: "No timer", exact: true })).toBeChecked();
  await expect(page.getByRole("button", { name: "Start test", exact: true })).toBeEnabled();
});

test("Enter selects an answer, arrows select within the group, and Next advances", async ({ page }) => {
  await page.goto("/ui-fixtures?mode=runner", { waitUntil: "networkidle" });
  const answer = page.getByRole("radio", { name: "A: Option A", exact: true });
  await answer.focus();
  await page.keyboard.press("Enter");
  await expect(answer).toHaveAttribute("aria-checked", "true");
  await expect(page.getByText("UI fixture question 1", { exact: true })).toBeVisible();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("radio", { name: "B: Option B", exact: true })).toHaveAttribute("aria-checked", "true");
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await expect(page.getByText("UI fixture question 2", { exact: true })).toBeFocused();
});

test("failed submission preserves answers and offers a visible retry", async ({ page }) => {
  await page.goto("/ui-fixtures?mode=runner", { waitUntil: "networkidle" });
  await page.getByRole("radio", { name: "A: Option A", exact: true }).click();
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await page.getByRole("radio", { name: "A: Option A", exact: true }).click();
  await page.route("**/api/test/submit", (route) => route.abort());
  await page.getByRole("button", { name: "Finish & submit" }).click();
  await expect(page.locator("main").getByRole("alert")).toContainText("Your answers are still saved");
  await expect(page.getByRole("button", { name: "Retry submission" })).toBeVisible();
  await expect(page.getByRole("radio", { name: "A: Option A", exact: true })).toHaveAttribute("aria-checked", "true");
  await page.getByRole("button", { name: "Exit test" }).click();
  await expect(page.getByRole("alertdialog")).toBeVisible();
  await page.getByRole("button", { name: "Keep learning" }).click();
  await expect(page.getByRole("alertdialog")).toHaveCount(0);
});

test("story editor labels work and a failed request retains the draft", async ({ page }) => {
  await page.goto("/ui-fixtures?mode=editor", { waitUntil: "networkidle" });
  await page.getByLabel("Title", { exact: true }).fill("A local story fixture for failure recovery");
  const body = page.getByLabel("Your story", { exact: true });
  const draft = "This is a disposable local fixture. ".repeat(8);
  await body.fill(draft);
  await page.getByRole("button", { name: "Preview", exact: true }).click();
  await expect(page.getByRole("button", { name: "Edit", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Edit", exact: true }).click();
  await page.route("**/api/blog/posts", (route) => route.abort());
  await page.getByRole("button", { name: "Submit for review" }).click();
  await expect(page.locator("main").getByRole("alert")).toContainText("Your draft is still here");
  await expect(body).toHaveValue(draft);
});

test("route error recovery requests the page again", async ({ page }) => {
  test.skip(page.viewportSize()?.width !== 360, "Framework recovery does not depend on screen width");
  await page.goto("/ui-fixtures?mode=error");
  await expect(page.getByRole("heading", { name: "Something went wrong" })).toBeVisible();
  const retried = page.waitForRequest((request) => request.url().includes("/ui-fixtures?mode=error") && request.method() === "GET");
  await page.getByRole("button", { name: "Try again", exact: true }).click();
  await retried;
});
