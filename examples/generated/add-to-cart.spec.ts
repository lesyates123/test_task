import { test, expect } from "../../tests/fixtures/ui";

test("Add a product to the cart", async ({
  testData,
  loginPage,
  inventoryPage,
  cartPage,
}) => {
  await loginPage.login(testData.users.standard);
  await inventoryPage.addFirstProductToCart();
  await expect(inventoryPage.getCartBadge()).toHaveText("1");
  await inventoryPage.openCart();
  await expect(cartPage.getCartItems()).toHaveCount(1);
});
