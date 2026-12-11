import { AuthenticatedPage } from "./AuthenticatedPage";

export class CartPage extends AuthenticatedPage {
  private readonly cartItems = this.page.locator(".cart_item");
  private readonly itemNames = this.page.locator(".inventory_item_name");
  private readonly removeButton = this.page.getByRole("button", {
    name: "Remove",
  });
  private readonly checkoutButton = this.page.getByRole("button", {
    name: "Checkout",
  });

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
