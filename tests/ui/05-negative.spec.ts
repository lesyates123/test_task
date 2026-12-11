import { expect, test } from "../fixtures/ui";

test("invalid credentials show an error", async ({ loginPage }) => {
  await loginPage.login("standard_user", "wrong_password");

  await expect(loginPage.getErrorMessage()).toContainText(
    "Username and password do not match",
  );
});

test("locked_out_user cannot log in", async ({ loginPage }) => {
  await loginPage.login("locked_out_user", "secret_sauce");

  await expect(loginPage.getErrorMessage()).toContainText(
    "Sorry, this user has been locked out",
  );
});
