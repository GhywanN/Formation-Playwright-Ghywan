import { Page, Locator } from "@playwright/test";

export class InventoryPage {

    page: Page;
    title: Locator;
    cartBadge: Locator;
    cartLink: Locator;
    text: Locator;

    constructor(page: Page) {
        this.page = page;
        this.title = page.locator('.title');
        this.cartBadge = page.locator('.shopping_cart_badge');
        this.cartLink = page.locator('.shopping_cart_link');
        this.text = page.locator('.inventory_item_price').first();
    }
async addBackpackToCart() {
    await this.page.locator('#add-to-cart-sauce-labs-backpack').click();
}
    async openCart() {;
        await this.cartLink.click();
    }
}