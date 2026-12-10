import { Page, expect } from '@playwright/test';

export class SearchProduct {
    constructor(private page: Page) {}

    async open() {
        await this.page.goto(
            'https://practicesoftwaretesting.com/'
        );
    }

    async searchForProduct(product: string) {
        await this.page.getByRole('textbox', {
            name: /search/i
        }).fill(product);

        await this.page.getByRole('button', {
            name: /search/i
        }).click();
    }

 

    
}