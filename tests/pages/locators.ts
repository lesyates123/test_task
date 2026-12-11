export const locators = {
  roles: {
    button: "button",
    combobox: "combobox",
  },
  cart: {
    badge: ".shopping_cart_badge",
    link: ".shopping_cart_link",
    item: ".cart_item",
  },
  inventory: {
    item: ".inventory_item",
    name: ".inventory_item_name",
    price: ".inventory_item_price",
  },
  login: {
    usernamePlaceholder: "Username",
    passwordPlaceholder: "Password",
    loginButton: "Login",
    error: '[data-test="error"]',
  },
  catalog: {
    title: "Products",
    addToCartButton: "Add to cart",
    sortCombobox: "Sort products",
  },
  cartPage: {
    removeButton: "Remove",
    checkoutButton: "Checkout",
  },
  checkout: {
    firstNamePlaceholder: "First Name",
    lastNamePlaceholder: "Last Name",
    postalCodePlaceholder: "Zip/Postal Code",
    continueButton: "Continue",
    error: '[data-test="error"]',
    overviewTitle: "Checkout: Overview",
    finishButton: "Finish",
    confirmationMessage: "Thank you for your order!",
  },
} as const;
