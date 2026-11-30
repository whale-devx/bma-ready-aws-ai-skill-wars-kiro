import { defineConfig, devices } from "@playwright/test";

const isCI = Boolean(process.env.CI);
const host = "127.0.0.1";
const port = 3199;
const baseURL = `http://${host}:${port}`;

// Optional system browser, e.g. PLAYWRIGHT_CHANNEL=chrome. Unset uses bundled Chromium.
const channel = process.env.PLAYWRIGHT_CHANNEL?.trim();

export default defineConfig({
  testDir: "./tests/integration",
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  workers: isCI ? 1 : undefined,
  reporter: isCI ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL,
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        ...(channel ? { channel } : {}),
      },
    },
  ],
  webServer: {
    command: `bun run start --port ${port} --hostname ${host}`,
    url: baseURL,
    reuseExistingServer: !isCI,
    timeout: 120_000,
    stdout: "pipe",
    stderr: "pipe",
  },
});
