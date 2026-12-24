import{ test as base } from "playwright-bdd";
import{ LoginPage } from "../pages/LoginPage";
import{ InventoryPage } from "../pages/InventoryPage";
import{ CartePage } from "../pages/CartePage"
import{ CheckoutPage } from "../pages/CheckoutPage";

//1. Liste des fixtures et leurs type
type MyFixtures = {
    loginPage: LoginPage;
    inventoryPage: InventoryPage;
    cartePage: CartePage;
    checkoutPage: CheckoutPage;

};

//2. On étend le test de Playwright
export const test = base.extend<MyFixtures>({
    loginPage: async ({ page } , use) => {
        await use(new LoginPage(page));
    },
    inventoryPage: async ({ page } , use) => {
        await use(new InventoryPage(page));
    },
    cartePage: async ({ page } , use) => {
        await use(new CartePage(page));
    },
    checkoutPage: async ({ page } , use) => {
        await use(new CheckoutPage(page));
    },
    
});
//3. On ré éxport expect pour tout importer ici
export { expect } from '@playwright/test';    
