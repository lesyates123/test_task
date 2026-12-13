import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./examples/generated",
  timeout: 90_000,
  reporter: [["list"]],
  use: {
    baseURL: process.env.UI_BASE_URL ?? "https://www.saucedemo.com",
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
