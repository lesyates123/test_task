import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./examples/generated",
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
