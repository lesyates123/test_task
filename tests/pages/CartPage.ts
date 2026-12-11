import { AuthenticatedPage } from "./AuthenticatedPage";
import { locators } from "./locators";

export class CartPage extends AuthenticatedPage {
  private readonly cartItems = this.page.locator(locators.cart.item);
  private readonly itemNames = this.page.locator(locators.inventory.name);
  private readonly removeButton = this.page.getByRole(locators.roles.button, {
    name: locators.cartPage.removeButton,
  });
  private readonly checkoutButton = this.page.getByRole(
    locators.roles.button,
    {
    name: locators.cartPage.checkoutButton,
    },
  );

  getCartItems() {
    return this.cartItems;
  }

  getFirstItemName() {
    return this.itemNames.first();
  }

  async removeFirstItem(): Promise<void> {
    await this.removeButton.click();
  }

  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
