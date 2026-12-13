import { test, expect } from "../../tests/fixtures/ui";

test("Successful login", async ({ testData, loginPage, inventoryPage }) => {
  await loginPage.login(testData.users.standard);
  await expect(inventoryPage.getUrl()).toMatch(testData.expected.inventoryUrl);
  await expect(inventoryPage.getPageTitle()).toBeVisible();
});
