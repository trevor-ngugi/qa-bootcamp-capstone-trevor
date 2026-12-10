import { test ,expect} from '@playwright/test';
import { HomePage } from '../pages/HomePage';


test('TC01 - Search for an existing product', async ({ page }) => {
  const home = new HomePage(page);
  await home.goto();

  await home.search('pliers');

  await expect(home.searchCaption).toContainText('pliers');
  await expect(home.searchCompleted).toBeVisible();

  // A known product is returned (this also rules out an empty result list).
  await expect(home.productNames.filter({ hasText: 'Combination Pliers' })).toBeVisible();

  // Every product shown on the first page matches the search term.
  for (const name of await home.productNames.allTextContents()) {
    expect(name.trim()).toMatch(/pliers/i);
  }
});