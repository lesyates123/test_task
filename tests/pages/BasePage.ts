import type { Page } from "@playwright/test";

export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  async navigate(path = "/"): Promise<void> {
    await this.page.goto(path);
  }

  getUrl(): string {
    return this.page.url();
  }
}
