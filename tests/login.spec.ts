import{ test, expect, Page } from '@playwright/test';
import{ LoginPage } from '../pages/LoginPage';
import connexion from '../data/connexion.json';
import users from '../data/users.json';

test.describe('Login tests',() => {
    test('Login test', async({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.gotosaucedemo();
        await loginPage.login(connexion.username, connexion.password);

        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
        await expect(page.getByText('Products')).toBeVisible();
        await expect(page.getByText('Products', { exact: true })).toBeVisible();
        await expect(page.getByText('Products', { exact: true })).toHaveText('Products');
    });

    test.skip('Login avec compte bloqué', async({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.gotosaucedemo();
        await loginPage.login(connexion.username_locked, connexion.password); 
        await expect(loginPage.errorMessage).toContainText('Sorry, this user has been locked out');
    });

    test.skip('Mauvais mot de passe', async({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.gotosaucedemo();
        await loginPage.login('standard_user', '123');
        await page.locator('#login-button').click(); 
        await expect(loginPage.errorMessage).toContainText('Epic sadface: Username and password do not match any user in this service');
    });
    test.skip('Login avec plusieurs combinaisons', async({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.gotosaucedemo();

        for (const user of users) {
            await loginPage.login(user.username, user.password);

            console.log(`Test de connexion avec ${user.username} et ${user.password}`);
            console.log(`Message d'erreur attendu ${user.error}`);
        }
    });
});