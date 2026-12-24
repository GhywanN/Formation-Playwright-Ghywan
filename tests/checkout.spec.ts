import {test, expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import {InventoryPage} from '../pages/InventoryPage';
import {CartePage} from '../pages/CartePage';
import { CheckoutPage } from '../pages/CheckoutPage';
import {uniqueName,uniqueLastName, randomPostalCode} from '../helpers/random';

test.describe('Tests du panier', () => {
    test('Checkout check', {tag : '@smoke'}, async ({page}) => {
        const loginPage = new LoginPage(page);
        const inventoryPage = new InventoryPage(page);
        const cartPage = new CartePage(page);
        const checkoutPage = new CheckoutPage(page);
        
        //login avec un utilisateur valide
        await loginPage.gotosaucedemo();
        await loginPage.login('standard_user', 'secret_sauce');

        // Ajouter un produit au panier
        await inventoryPage.addBackpackToCart();
        
        // Ouvrir le panier
        await inventoryPage.openCart();

        // Cliquer sur le bouton de checkout
        await cartPage.checkout();

        await checkoutPage.fillInformation(uniqueName('Ghywan'), uniqueLastName('Nabet'), randomPostalCode());
      
        await checkoutPage.finish();

        await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');
        await checkoutPage.completeHeaderCheck();

    });
});
    