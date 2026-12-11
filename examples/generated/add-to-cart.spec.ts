import { test, expect } from "../../tests/fixtures/ui";

test("Add a product to the cart", async ({ loginPage, inventoryPage, cartPage }) => {
  await loginPage.login("standard_user", "secret_sauce");
  await inventoryPage.addFirstProductToCart();
  await expect(inventoryPage.getCartBadge()).toHaveText("1");
  await inventoryPage.openCart();
  await expect(cartPage.getCartItems()).toHaveCount(1);
});
