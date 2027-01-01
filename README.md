# Infrangible Cart Popup

Shows a popup after a product was added to the cart. Magento only shows a message at the top of the page, which
customers easily miss further down on the page.

## How it works

- The popup shows the image, the name and the quantity in the cart of the added product, and the subtotal of the cart.
- **Continue Shopping** closes the popup, **Go to Cart** leads to the cart.
- It appears on all pages on which products are added to the cart without loading the page again: product pages,
  categories, search results and product widgets.
- If a product cannot be added, for example because an option is missing, the popup does not appear.
- The content comes from the cart data that Magento loads anyway, so there are no additional requests and the pages can
  still be cached.

## Configuration

Stores > Configuration > Infrangible Solutions > Cart Popup, per store view. The popup is disabled by default.

The popup does not appear if Magento leads the customer to the cart after adding a product (Stores > Configuration >
Sales > Checkout > Shopping Cart > After Adding a Product Redirect to Shopping Cart).

The popup is built for the standard Magento frontend (Luma and Luma-based themes).

## Requirements

- Magento Open Source or Adobe Commerce 2.4.6 or newer
- PHP 8.1 or newer

For the Hyvä theme: [Infrangible Cart Popup Hyvä](https://www.infrangible.dev/modules/checkout-cart-popup-hyva).

## Installation

```bash
composer require infrangible/m2-checkout-cart-popup
bin/magento module:enable Infrangible_CheckoutCartPopup
bin/magento setup:upgrade
```

In production mode, also run `bin/magento setup:di:compile`.

## License

Infrangible Cart Popup is licensed under the MIT License - see the LICENSE file for details.
