import { test, expect } from "../fixtures/ui";

test("adding a product updates the cart badge and cart contents", async ({
  testData,
  loginPage,
  inventoryPage,
  cartPage,
}) => {
  await loginPage.login(testData.users.standard);
  await inventoryPage.addFirstProductToCart();

  await expect(inventoryPage.getCartBadge()).toHaveText(
    testData.expected.cartBadgeCount,
  );
  await inventoryPage.openCart();
  await expect(cartPage.getCartItems()).toHaveCount(
    testData.expected.cartItemCount,
  );
  await expect(cartPage.getFirstItemName()).toHaveText(
    testData.expected.firstProductName,
  );
});

test("removing a product clears the cart", async ({
  testData,
  loginPage,
  inventoryPage,
  cartPage,
}) => {
  await loginPage.login(testData.users.standard);
  await inventoryPage.addFirstProductToCart();
  await inventoryPage.openCart();
  await cartPage.removeFirstItem();

  await expect(cartPage.getCartItems()).toHaveCount(
    testData.expected.emptyCartItemCount,
  );
  await expect(cartPage.getCartBadge()).toHaveCount(
    testData.expected.emptyCartBadgeCount,
  );
});
