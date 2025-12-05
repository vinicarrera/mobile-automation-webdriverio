import LoginScreen from '../screenobjects/login.screen';
import CatalogScreen from '../screenobjects/catalog.screen';
import CartScreen from '../screenobjects/cart.screen';

describe('My Demo App - Purchase Flow', () => {
    it('should login with valid credentials', async () => {
        // Navigate to Login (assuming app starts on Catalog, need to open menu or go to login)
        // For the demo app, often you can just click the menu or "Login"
        // But let's assume we are on the catalog and want to login first.
        // Actually, the prompt says "Login com sucesso -> Adicionar item".
        // We might need to navigate to the login screen first.

        // Let's assume a simple flow:
        // 1. Open Menu -> Login (We might need a Menu ScreenObject, but let's keep it simple or use a direct selector if needed)
        // For simplicity, let's assume we can access the login screen directly or it's part of the flow.
        // Wait, the standard demo app usually starts on the catalog.
        // Let's add a step to go to login if needed.

        // Using a hamburger menu selector for now to get to login
        const menuButton = $('~open menu');
        if (await menuButton.isDisplayed()) {
            await menuButton.click();
            await $('~menu item log in').click();
        }

        await LoginScreen.login('bob@example.com', '10203040');

        // Verify we are back on catalog or logged in
        // Usually it goes back to catalog
        await expect(CatalogScreen.productList).toBeDisplayed();
    });

    it('should add an item to the cart', async () => {
        await CatalogScreen.selectFirstProduct();
        await CatalogScreen.addToCart();

        // Verify cart badge updates or some feedback
        // Then go to cart
        await CatalogScreen.goToCart();
    });

    it('should validate the item in the cart', async () => {
        await expect(CartScreen.cartScreen).toBeDisplayed();
        const isItemThere = await CartScreen.isItemDisplayed();
        expect(isItemThere).toBe(true);

        // Optional: Proceed to checkout
        // await CartScreen.proceedToCheckout();
    });
});
