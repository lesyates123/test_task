import { AuthenticatedPage } from "./AuthenticatedPage";
import { locators } from "./locators";

type CheckoutCustomer = {
  firstName: string;
  lastName: string;
  postalCode: string;
};

export class CheckoutPage extends AuthenticatedPage {
  private readonly firstNameInput = this.page.getByPlaceholder(
    locators.checkout.firstNamePlaceholder,
  );
  private readonly lastNameInput = this.page.getByPlaceholder(
    locators.checkout.lastNamePlaceholder,
  );
  private readonly postalCodeInput = this.page.getByPlaceholder(
    locators.checkout.postalCodePlaceholder,
  );
  private readonly continueButton = this.page.getByRole(
    locators.roles.button,
    {
    name: locators.checkout.continueButton,
    },
  );
  private readonly errorMessage = this.page.locator(locators.checkout.error);

  async fillCustomerDetails(customer: CheckoutCustomer): Promise<void> {
    await this.firstNameInput.fill(customer.firstName);
    await this.lastNameInput.fill(customer.lastName);
    await this.postalCodeInput.fill(customer.postalCode);
  }

  async continueCheckout(): Promise<void> {
    await this.continueButton.click();
  }

  getErrorMessage() {
    return this.errorMessage;
  }
}
