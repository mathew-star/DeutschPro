import { expect, test } from "@playwright/test";

for (const path of ["/", "/today", "/test/general", "/reading", "/grammar", "/roadmap", "/basics", "/exam", "/login"]) {
  test(`${path} fits the viewport`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.ok()).toBe(true);
    await expect(page.locator("h1")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}

test("phone navigation opens a sheet and reaches a practice page", async ({ page }) => {
  test.skip((page.viewportSize()?.width ?? 1280) > 832, "Desktop uses the header navigation");
  await page.goto("/");
  await page.getByRole("navigation", { name: "App", exact: true }).getByRole("button", { name: "Practice" }).click();
  const sheet = page.getByRole("dialog");
  await expect(sheet).toBeVisible();
  await sheet.getByRole("link", { name: /Grammar/ }).click();
  await expect(page).toHaveURL(/\/grammar$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("German grammar");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("tutor traps focus, fits a short viewport, and returns focus on Escape", async ({ page }) => {
  await page.goto("/");
  const opener = page.getByRole("button", { name: "Open German tutor chat" });
  await opener.click();
  const dialog = page.getByRole("dialog", { name: "German tutor" });
  await expect(dialog).toBeVisible();
  await expect(dialog).toHaveAttribute("aria-modal", "true");
  for (let index = 0; index < 12; index++) await page.keyboard.press("Tab");
  expect(await dialog.evaluate((element) => element.contains(document.activeElement))).toBe(true);
  await page.setViewportSize({ width: page.viewportSize()?.width ?? 360, height: 480 });
  const send = page.getByRole("button", { name: "Send message", exact: true });
  await expect(send).toBeInViewport();
  await expect(page.getByLabel("Message the German tutor")).toHaveCSS("font-size", "16px");
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(opener).toBeFocused();
});

test("setup choices use native radio controls and preserve settings", async ({ page }) => {
  await page.goto("/test/general");
  const mixed = page.getByRole("radio", { name: /Find my level/ });
  await expect(mixed).toBeChecked();
  await page.locator("summary").filter({ hasText: "Timer & skill focus" }).click();
  await page.getByText("No timer", { exact: true }).click();
  await page.getByRole("form", { name: "Test settings" }).getByText("Grammar", { exact: true }).click();
  await expect(page.getByText("No timer · Grammar", { exact: true })).toBeVisible();
  const start = page.getByRole("button", { name: "Start test", exact: true });
  if ((page.viewportSize()?.width ?? 1280) <= 832) await expect(start).toBeInViewport();
  else await expect(start).toBeVisible();
});
