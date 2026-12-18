import { copyFile, mkdir, rm } from "node:fs/promises";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

// The route exists only while these local component journeys run. No fixtures
// or answer keys are added to the shipped application.
const base = new URL(process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000");
if (!["localhost", "127.0.0.1", "[::1]"].includes(base.hostname)) {
  throw new Error("UI fixture checks require a local development server");
}
const target = new URL("../app/ui-fixtures/", import.meta.url);
await mkdir(target); // Refuse to overwrite an existing route.
try {
  await copyFile(new URL("../tests/fixtures/ui-page.tsx", import.meta.url), new URL("page.tsx", target));
  const code = await new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [require.resolve("@playwright/test/cli"), "test"], {
      stdio: "inherit", env: { ...process.env, UI_FIXTURES: "1" },
    });
    child.on("error", reject);
    child.on("exit", (status) => resolve(status ?? 1));
  });
  process.exitCode = code;
} finally {
  await rm(target, { recursive: true });
}
