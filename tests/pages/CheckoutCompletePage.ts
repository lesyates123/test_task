import { AuthenticatedPage } from "./AuthenticatedPage";

export class CheckoutCompletePage extends AuthenticatedPage {
  private readonly confirmationMessage = this.page.getByText(
    "Thank you for your order!",
    { exact: true },
  );

  getConfirmationMessage() {
    return this.confirmationMessage;
  }
}
