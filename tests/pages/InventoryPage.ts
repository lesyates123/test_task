import { AuthenticatedPage } from "./AuthenticatedPage";

export class InventoryPage extends AuthenticatedPage {
  private readonly pageTitle = this.page.getByText("Products", {
    exact: true,
  });
  private readonly inventoryItems = this.page.locator(".inventory_item");
  private readonly productNames = this.page.locator(".inventory_item_name");
  private readonly productPrices = this.page.locator(".inventory_item_price");
  private readonly addToCartButtons = this.page.getByRole("button", {
    name: "Add to cart",
  });
  private readonly sortSelect = this.page.getByRole("combobox", {
    name: "Sort products",
  });

  getPageTitle() {
    return this.pageTitle;
  }

  getInventoryItems() {
    return this.inventoryItems;
  }

  getFirstProductName() {
    return this.productNames.first();
  }

  getFirstProductPrice() {
    return this.productPrices.first();
  }

  async addFirstProductToCart(): Promise<void> {
    await this.addToCartButtons.first().click();
  }

  async sortBy(option: "az" | "za" | "lohi" | "hilo"): Promise<void> {
    await this.sortSelect.selectOption(option);
  }
}
