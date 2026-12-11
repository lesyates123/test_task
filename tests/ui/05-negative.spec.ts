import { expect, test } from "../fixtures/ui";

test("invalid credentials show an error", async ({ testData, loginPage }) => {
  await loginPage.login(testData.users.invalidPassword);

  await expect(loginPage.getErrorMessage()).toContainText(
    "Username and password do not match",
  );
});

test("locked_out_user cannot log in", async ({ testData, loginPage }) => {
  await loginPage.login(testData.users.lockedOut);

  await expect(loginPage.getErrorMessage()).toContainText(
    "Sorry, this user has been locked out",
  );
});
