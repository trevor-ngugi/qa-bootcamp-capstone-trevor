import { test, expect } from '@playwright/test';

const API_URL = 'https://api.practicesoftwaretesting.com';

test('TC01 - API product search returns matching products', async ({ request }) => {
  const response = await request.get(`${API_URL}/products/search`, {
    params: { q: 'pliers' },
    headers: { Accept: 'application/json' },
  });

  expect(response.status()).toBe(200);
  const body: { data: { name: string }[] } = await response.json();
  const names = body.data.map((product) => product.name);

  // A known product is returned (this also rules out an empty list).
  expect(names).toContain('Combination Pliers');

  // Every product on the first page matches the search term.
  for (const name of names) {
    expect(name).toMatch(/pliers/i);
  }
});