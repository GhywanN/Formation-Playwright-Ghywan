import {createBdd } from 'playwright-bdd';
import { test, expect } from '../fixtures/pages';

// On donne nos fixtures à Cucumber
const { Given, When, Then } = createBdd(test);

Given ('I am on the login page', async ({ loginPage }) => {
    await loginPage.gotosaucedemo();
});

When ('I enter my username {string}', async ({ loginPage }, username: string) => {
    await loginPage.usernameInput.fill(username);
});

When ('I enter my password {string}', async ({ loginPage }, password: string) => {
    await loginPage.passwordInput.fill(password);
});

When ('I click the login button', async ({ loginPage }) => {
    await loginPage.loginButton.click();
});

Then ('I should see the products page', async ({ inventoryPage }) => {
    await expect(inventoryPage.title).toHaveText("Products");
});
Then ('I should see an error message {string}', async ({ loginPage }, expectedMessage: string) => {
    await expect(loginPage.errorMessage).toHaveText(expectedMessage);
});
