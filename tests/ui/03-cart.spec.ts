import { test, expect } from "../fixtures/ui";

test("adding a product updates the cart badge and cart contents", async ({
  loginPage,
  inventoryPage,
  cartPage,
}) => {
  await loginPage.login("standard_user", "secret_sauce");
  await inventoryPage.addFirstProductToCart();

  await expect(inventoryPage.getCartBadge()).toHaveText("1");
  await inventoryPage.openCart();
  await expect(cartPage.getCartItems()).toHaveCount(1);
  await expect(cartPage.getFirstItemName()).toHaveText(
    "Sauce Labs Backpack",
  );
});

test("removing a product clears the cart", async ({
  loginPage,
  inventoryPage,
  cartPage,
}) => {
  await loginPage.login("standard_user", "secret_sauce");
  await inventoryPage.addFirstProductToCart();
  await inventoryPage.openCart();
  await cartPage.removeFirstItem();

  await expect(cartPage.getCartItems()).toHaveCount(0);
  await expect(cartPage.getCartBadge()).toHaveCount(0);
});
