import { expect, test } from "../fixtures/ui";

test("standard_user logs in and sees the catalog", async ({
  testData,
  loginPage,
  inventoryPage,
}) => {
  await loginPage.login(testData.users.standard);

  await expect(inventoryPage.getUrl()).toMatch(testData.expected.inventoryUrl);
  await expect(inventoryPage.getPageTitle()).toBeVisible();
  await expect(inventoryPage.getInventoryItems()).toHaveCount(
    testData.expected.catalogItemCount,
  );
});
