import type { Locator, Page } from '@playwright/test';

export class HomePage {
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly searchCaption: Locator;
  readonly searchCompleted: Locator;
  readonly productNames: Locator;

  constructor(private readonly page: Page) {
    this.searchInput = page.getByRole('textbox', { name: 'Search' });
    this.searchButton = page.getByRole('button', { name: 'Search', exact: true });
    this.searchCaption = page.getByRole('heading', { name: /Searched for:/ });
    this.searchCompleted = page.locator('[data-test="search_completed"]');
    this.productNames = page.getByRole('heading', { level: 5 });
  }

  async goto() {
    await this.page.goto('https://practicesoftwaretesting.com/');
    await this.productNames.filter({ hasText: /\S/ }).first().waitFor();
  }

  async search(term: string) {
    await this.searchInput.fill(term);
    await this.searchButton.click();
  }
}