import { test, expect } from "../../tests/fixtures/ui";

test("Complete checkout", async ({
  testData,
  loginPage,
  inventoryPage,
  cartPage,
  checkoutPage,
  checkoutOverviewPage,
  checkoutCompletePage,
}) => {
  await loginPage.login(testData.users.standard);
  await inventoryPage.addFirstProductToCart();
  await inventoryPage.openCart();
  await cartPage.proceedToCheckout();
  await checkoutPage.fillCustomerDetails(testData.checkoutCustomer);
  await checkoutPage.continueCheckout();
  await expect(checkoutOverviewPage.getPageTitle()).toBeVisible();
  await checkoutOverviewPage.finishCheckout();
  await expect(
    checkoutCompletePage.getConfirmationMessage(),
  ).toBeVisible();
});
