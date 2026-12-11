import { AuthenticatedPage } from "./AuthenticatedPage";
import { locators } from "./locators";

export class CheckoutCompletePage extends AuthenticatedPage {
  private readonly confirmationMessage = this.page.getByText(
    locators.checkout.confirmationMessage,
    { exact: true },
  );

  getConfirmationMessage() {
    return this.confirmationMessage;
  }
}
