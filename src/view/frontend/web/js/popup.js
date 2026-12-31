/**
 * @author      Andreas Knollmann
 * @copyright   Copyright (c) 2014-2026 Softwareentwicklung Andreas Knollmann
 * @license     http://www.opensource.org/licenses/mit-license.php MIT
 */

/**
 * Shows a popup after a product was added to the cart.
 */
define([
    'jquery',
    'Magento_Customer/js/customer-data',
    'mage/translate'
], function ($, customerData, $t) {
    'use strict';

    /**
     * The cart data of Magento.
     *
     * @typedef {Object} CartData
     * @property {CartItem[]} [items]
     * @property {String} [subtotal]
     */

    /**
     * A product in the cart data of Magento.
     *
     * @typedef {Object} CartItem
     * @property {String} product_id
     * @property {String} product_name
     * @property {{src: String, width: Number, height: Number}} [product_image]
     * @property {Number} qty
     */

    let addedProductIds = null;

    /**
     * Returns the added product in the cart. The newest products are the first ones.
     *
     * @param {CartItem[]} items
     * @param {String[]} productIds
     * @return {CartItem}
     */
    function findItem(items, productIds) {
        return items.find(function (item) {
            return productIds.includes(String(item['product_id']));
        }) || items[0];
    }

    /**
     * Returns the text of a value of the cart data, which can contain HTML entities.
     *
     * @param {string} html
     * @return {string}
     */
    function getText(html) {
        return new DOMParser().parseFromString(html || '', 'text/html').body.textContent.trim();
    }

    /**
     * Creates the content of the popup.
     *
     * @param {CartItem} item
     * @param {CartData} cart
     * @return {jQuery}
     */
    function createContent(item, cart) {
        const content = $('<div>', {'class': 'cart-popup-content'}),
            details = $('<div>', {'class': 'cart-popup-details'}),
            image = item['product_image'];

        if (image && image.src) {
            content.append($('<img>', {src: image.src, alt: '', width: image.width, height: image.height}));
        }

        details.append(
            $('<strong>', {'class': 'cart-popup-name', text: getText(item['product_name'])}),
            $('<div>', {text: $t('Quantity in the cart: %1').replace('%1', String(item.qty))}),
            $('<div>', {text: $t('Cart Subtotal: %1').replace('%1', getText(cart.subtotal))})
        );

        return content.append(details);
    }

    /**
     * Opens the popup. The script of the popup is only loaded now, because most pages do not need it.
     *
     * @param {jQuery} content
     * @param {string} cartUrl
     */
    function openPopup(content, cartUrl) {
        require(['Magento_Ui/js/modal/modal'], function (modal) {
            modal({
                type: 'popup',
                title: $t('Added to Your Cart'),
                modalClass: 'cart-popup',
                buttons: [
                    {
                        text: $t('Continue Shopping'),
                        'class': 'action secondary',

                        /**
                         * Closes the popup.
                         */
                        click: function () {
                            this.closeModal();
                        }
                    },
                    {
                        text: $t('Go to Cart'),
                        'class': 'action primary',

                        /**
                         * Opens the cart.
                         */
                        click: function () {
                            window.location.assign(cartUrl);
                        }
                    }
                ],

                /**
                 * Removes the popup, as the next one has another content.
                 */
                closed: function () {
                    const popup = content.closest('.cart-popup');

                    content.modal('destroy');
                    popup.remove();
                }
            }, content);

            content.modal('openModal');
        });
    }

    return function (config) {
        $(document).on('ajax:addToCart', function (event, data) {
            const response = data && data.response || {};

            // with an address, Magento leaves the page: to the cart, or to the product after an error
            addedProductIds = response.backUrl ? null : (data.productIds || []).map(String);
        });

        // the cart data are updated after the product was added
        customerData.get('cart').subscribe(function (cart) {
            const items = cart.items || [],
                productIds = addedProductIds;

            if (productIds === null || items.length === 0) {
                return;
            }

            addedProductIds = null;

            openPopup(createContent(findItem(items, productIds), cart), config.cartUrl);
        });
    };
});
