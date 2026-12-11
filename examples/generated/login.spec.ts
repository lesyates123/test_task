import { test, expect } from "../../tests/fixtures/ui";

test("Successful login", async ({ testData, loginPage, inventoryPage }) => {
  await loginPage.login(testData.users.standard);
  await expect(inventoryPage.getUrl()).toMatch(/inventory\.html$/);
  await expect(inventoryPage.getPageTitle()).toBeVisible();
});
