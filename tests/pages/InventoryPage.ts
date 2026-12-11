import { AuthenticatedPage } from "./AuthenticatedPage";
import { locators } from "./locators";

export class InventoryPage extends AuthenticatedPage {
  private readonly pageTitle = this.page.getByText(locators.catalog.title, {
    exact: true,
  });
  private readonly inventoryItems = this.page.locator(locators.inventory.item);
  private readonly productNames = this.page.locator(locators.inventory.name);
  private readonly productPrices = this.page.locator(locators.inventory.price);
  private readonly addToCartButtons = this.page.getByRole(
    locators.roles.button,
    {
    name: locators.catalog.addToCartButton,
    },
  );
  private readonly sortSelect = this.page.getByRole(locators.roles.combobox, {
    name: locators.catalog.sortCombobox,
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
