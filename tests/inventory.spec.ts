import {test, expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import {InventoryPage} from '../pages/InventoryPage';
//import {CartePage} from '../pages/CartePage';
//import { CheckoutPage } from '../pages/CheckoutPage';
import connexion from '../data/connexion.json';
import { priceToNumber } from '../helpers/price';

test('Le sac coute moins de 50$', async({page}) => {
    //test('Checkout check', async ({page}) => {
        const loginPage = new LoginPage(page);
                
        //login avec un utilisateur valide
        await loginPage.gotosaucedemo();
        await loginPage.login(connexion.username, connexion.password);

       //const price = await page.locator('.inventory_item_price').first().textContent();
        const inventoryPage = new InventoryPage(page);
        const text = await inventoryPage.text.textContent();
        const price = priceToNumber(text || '');

        //const cartPage = new CartePage(page);
        //const checkoutPage = new CheckoutPage(page);
        // // Ajouter un produit au panier
        // await inventoryPage.addBackpackToCart();
        
        // // Ouvrir le panier
        // await inventoryPage.openCart();
        // await expect(price).toBeLessThan(50);

        // // Cliquer sur le bouton de checkout
        // await cartPage.checkout();

        // await checkoutPage.fillInformation(uniqueName('Ghywan'), uniqueLastName('Nabet'), randomPostalCode());
      
        // await checkoutPage.finish();

        // await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');
        // await checkoutPage.completeHeaderCheck();
        expect(price).toBeLessThan(50);
        console.log('Prix du sac à dos :', price);

    });
    