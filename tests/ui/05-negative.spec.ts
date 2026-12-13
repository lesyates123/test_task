import { expect, test } from "../fixtures/ui";

test("invalid credentials show an error", async ({ testData, loginPage }) => {
  await loginPage.login(testData.users.invalidPassword);

  await expect(loginPage.getErrorMessage()).toContainText(
    testData.expected.invalidCredentialsError,
  );
});

test("locked_out_user cannot log in", async ({ testData, loginPage }) => {
  await loginPage.login(testData.users.lockedOut);

  await expect(loginPage.getErrorMessage()).toContainText(
    testData.expected.lockedOutUserError,
  );
});
