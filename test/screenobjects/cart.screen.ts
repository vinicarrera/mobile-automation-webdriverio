import { $ } from '@wdio/globals'

class CartScreen {
    // Selectors
    get cartScreen() {
        return $('~cart screen');
    }

    get btnCheckout() {
        return $('~Proceed To Checkout button');
    }

    get cartItem() {
        // Generic selector for an item row in the cart
        return $('~product row');
    }

    // Actions
    async isItemDisplayed() {
        return await this.cartItem.isDisplayed();
    }

    async proceedToCheckout() {
        await this.btnCheckout.click();
    }
}

export default new CartScreen();
