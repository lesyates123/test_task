import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";

type Credentials = {
  username: string;
  password: string;
};

export class LoginPage extends BasePage {
  private readonly usernameInput = this.page.getByPlaceholder("Username");
  private readonly passwordInput = this.page.getByPlaceholder("Password");
  private readonly loginButton = this.page.getByRole("button", {
    name: "Login",
  });
  private readonly errorMessage = this.page.locator('[data-test="error"]');

  async login(credentials: Credentials): Promise<void> {
    await expect(async () => {
      await this.navigate();
      await this.waitUntilReady();
      await this.usernameInput.fill(credentials.username);
      await this.passwordInput.fill(credentials.password);
      await this.loginButton.click();
    }).toPass({
      timeout: 60_000,
      intervals: [1_000, 2_000, 5_000],
    });
  }

  async waitUntilReady(): Promise<void> {
    await this.usernameInput.waitFor({ state: "visible" });
  }

  getErrorMessage() {
    return this.errorMessage;
  }
}
