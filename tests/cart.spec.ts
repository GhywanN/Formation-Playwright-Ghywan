import{ test, expect } from '@playwright/test';
import{ LoginPage } from '../pages/LoginPage';
import{ InventoryPage } from '../pages/InventoryPage'; 
import { CartePage } from '../pages/CartePage';

test('ajouter un produit au panier', async({ page }) => {
        const loginpage = new LoginPage(page);
        const inventoryPage = new InventoryPage(page);
        const cartePage = new CartePage(page);


        await loginpage.gotosaucedemo();
        await loginpage.login('standard_user', 'secret_sauce');
        
        await inventoryPage.addBackpackToCart();
        await expect(inventoryPage.cartBadge).toHaveText('1');

        await inventoryPage.openCart();
        await expect(cartePage.items).toHaveCount(1);

        
    });