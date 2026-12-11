import { AuthenticatedPage } from "./AuthenticatedPage";

export class CheckoutPage extends AuthenticatedPage {
  private readonly firstNameInput = this.page.getByPlaceholder("First Name");
  private readonly lastNameInput = this.page.getByPlaceholder("Last Name");
  private readonly postalCodeInput =
    this.page.getByPlaceholder("Zip/Postal Code");
  private readonly continueButton = this.page.getByRole("button", {
    name: "Continue",
  });
  private readonly errorMessage = this.page.locator('[data-test="error"]');

  async fillCustomerDetails(
    firstName: string,
    lastName: string,
    postalCode: string,
  ): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async continueCheckout(): Promise<void> {
    await this.continueButton.click();
  }

  getErrorMessage() {
    return this.errorMessage;
  }
}
