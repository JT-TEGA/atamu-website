import { defineConfig, devices } from "@playwright/test";

/**
 * Smoke tests. Run `npm run build` first, then `npm run test:e2e`.
 * First time on a new machine: `npx playwright install chromium`.
 */
const port = 3100;

export default defineConfig({
  testDir: "./tests",
  timeout: 45_000,
  fullyParallel: true,
  reporter: [["list"]],
  use: {
    baseURL: `http://localhost:${port}`,
    launchOptions: process.env.PW_CHROME ? { executablePath: process.env.PW_CHROME } : undefined,
  },
  projects: [
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 900 } },
    },
    { name: "mobile", use: { ...devices["Pixel 7"], viewport: { width: 375, height: 800 } } },
  ],
  webServer: {
    command: `npm run start -- -p ${port}`,
    port,
    reuseExistingServer: true,
    env: { FORM_SIGNING_SECRET: "playwright-test-secret-0123456789abcdef" },
  },
});
