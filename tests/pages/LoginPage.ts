import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";
import { locators } from "./locators";

type Credentials = {
  username: string;
  password: string;
};

export class LoginPage extends BasePage {
  private readonly usernameInput = this.page.getByPlaceholder(
    locators.login.usernamePlaceholder,
  );
  private readonly passwordInput = this.page.getByPlaceholder(
    locators.login.passwordPlaceholder,
  );
  private readonly loginButton = this.page.getByRole(locators.roles.button, {
    name: locators.login.loginButton,
  });
  private readonly errorMessage = this.page.locator(locators.login.error);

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
