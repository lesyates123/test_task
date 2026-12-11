import { BasePage } from "./BasePage";
import { locators } from "./locators";

export abstract class AuthenticatedPage extends BasePage {
  protected readonly cartLink = this.page.locator(locators.cart.link);
  protected readonly cartBadge = this.page.locator(locators.cart.badge);

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  getCartBadge() {
    return this.cartBadge;
  }
}
