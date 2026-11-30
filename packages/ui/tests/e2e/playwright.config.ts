// U001 browser flow. Run after `bun run build`:
//   bunx playwright test -c packages/ui/tests/e2e/playwright.config.ts
// The root playwright.config.ts only scans tests/integration, which U001 does not own.
import { defineConfig, devices } from "@playwright/test";

const host = "127.0.0.1";
const port = 3199;
const baseURL = `http://${host}:${port}`;
const channel = process.env.PLAYWRIGHT_CHANNEL?.trim();

export default defineConfig({
  testDir: ".",
  testMatch: "*.e2e.ts",
  workers: 1,
  reporter: "list",
  use: { baseURL },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"], ...(channel ? { channel } : {}) } },
  ],
  webServer: {
    command: `bun run start --port ${port} --hostname ${host}`,
    cwd: "../../../..",
    url: baseURL,
    reuseExistingServer: true,
    timeout: 120_000,
  },
});
