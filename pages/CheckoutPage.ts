import { Page, Locator } from '@playwright/test';

export class CheckoutPage {
    page: Page;
    completeHeader: Locator;

    constructor(page: Page) {
        this.page = page;
        this.completeHeader = page.locator('.complete-header');
    }

    async fillInformation(firstName: string, lastName: string, postalCode: string) {
        await this.page.locator('#first-name').fill(firstName);
        await this.page.locator('#last-name').fill(lastName);
        await this.page.locator('#postal-code').fill(postalCode);
        await this.page.locator('#continue').click();

    }
    async finish() {
        await this.page.locator('#finish').click();
    }
    async completeHeaderCheck() {
        await this.completeHeader.waitFor({ state: 'visible' });
        const headerText = await this.completeHeader.textContent();
}
};