import { test, expect } from '../fixtures/pages';

test('connexion', async ({loginPage,inventoryPage,cartePage,checkoutPage}) => {
    await loginPage.gotosaucedemo();
    await loginPage.login('standard_user','secret_sauce');
    await expect(loginPage.page).toHaveURL('https://www.saucedemo.com/inventory.html');

    await inventoryPage.addBackpackToCart();
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.openCart();
    await expect(cartePage.items).toHaveCount(1);

    await cartePage.checkout();

    await checkoutPage.fillInformation('Amar', 'Bouzouar', '75001');
    await checkoutPage.finish();

    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
});
