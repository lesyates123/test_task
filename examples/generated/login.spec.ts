import { test, expect } from "../../tests/fixtures/ui";

test("Successful login", async ({ loginPage, inventoryPage }) => {
  await loginPage.login("standard_user", "secret_sauce");
  await expect(inventoryPage.getUrl()).toMatch(/inventory\.html$/);
  await expect(inventoryPage.getPageTitle()).toBeVisible();
});
