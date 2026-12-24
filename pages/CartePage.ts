import { Page, Locator } from '@playwright/test';

export class CartePage {
    page: Page;
    items: Locator;
    checkoutButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.items = page.locator('.cart_item');
        this.checkoutButton = page.locator('#checkout');
    }

    async checkout() {
        await this.checkoutButton.click();
    }
}