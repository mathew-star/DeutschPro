import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  testMatch: process.env.UI_FIXTURES ? "task-flows.spec.ts" : "mobile.spec.ts",
  outputDir: process.env.UI_FIXTURES ? "test-results/ui" : "test-results/mobile",
  fullyParallel: true,
  timeout: 60000,
  workers: 2,
  reporter: [["list"], ["html", { open: "never", outputFolder: process.env.UI_FIXTURES ? "playwright-report/ui" : "playwright-report/mobile" }]],
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    launchOptions: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH
      ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH }
      : {},
  },
  projects: [320, 360, 390, 768, 1280].map((width) => ({
    name: `chromium-${width}`,
    use: { browserName: "chromium", viewport: { width, height: 800 } },
  })),
});
