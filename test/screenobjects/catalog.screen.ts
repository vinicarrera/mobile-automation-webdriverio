import { $ } from '@wdio/globals'

class CatalogScreen {
    // Selectors
    get productList() {
        return $('~products screen');
    }

    // Helper to get a product by name or index
    // For the demo app, we can often just click the first one or find by text
    get firstProduct() {
        // Assuming the first item in the list
        return $('(//android.view.ViewGroup[@content-desc="store item"])[1]');
    }

    get btnAddToCart() {
        return $('~Add To Cart button');
    }

    get btnCart() {
        return $('~cart badge');
    }

    // Actions
    async selectFirstProduct() {
        await this.firstProduct.click();
    }

    async addToCart() {
        await this.btnAddToCart.click();
    }

    async goToCart() {
        await this.btnCart.click();
    }
}

export default new CatalogScreen();
