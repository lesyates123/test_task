import { BasePage } from "./BasePage";

export abstract class AuthenticatedPage extends BasePage {
  protected readonly cartLink = this.page.locator(".shopping_cart_link");
  protected readonly cartBadge = this.page.locator(".shopping_cart_badge");

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  getCartBadge() {
    return this.cartBadge;
  }
}
