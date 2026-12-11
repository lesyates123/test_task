import { test, expect } from "../../tests/fixtures/ui";

test("Complete checkout", async ({
  loginPage,
  inventoryPage,
  cartPage,
  checkoutPage,
  checkoutOverviewPage,
  checkoutCompletePage,
}) => {
  await loginPage.login("standard_user", "secret_sauce");
  await inventoryPage.addFirstProductToCart();
  await inventoryPage.openCart();
  await cartPage.proceedToCheckout();
  await checkoutPage.fillCustomerDetails("Ada", "Lovelace", "01001");
  await checkoutPage.continueCheckout();
  await expect(checkoutOverviewPage.getPageTitle()).toBeVisible();
  await checkoutOverviewPage.finishCheckout();
  await expect(
    checkoutCompletePage.getConfirmationMessage(),
  ).toBeVisible();
});
