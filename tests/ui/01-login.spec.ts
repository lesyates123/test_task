import { expect, test } from "../fixtures/ui";

test("standard_user logs in and sees the catalog", async ({
  loginPage,
  inventoryPage,
}) => {
  await loginPage.login("standard_user", "secret_sauce");

  await expect(inventoryPage.getUrl()).toMatch(/inventory\.html$/);
  await expect(inventoryPage.getPageTitle()).toBeVisible();
  await expect(inventoryPage.getInventoryItems()).toHaveCount(6);
});
