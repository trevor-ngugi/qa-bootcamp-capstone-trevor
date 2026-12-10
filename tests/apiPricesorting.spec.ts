
import { test, expect } from '@playwright/test';

test('TC08 - API price sorting ascending', async ({ request }) => {

    // Arrange: define the request
    const response = await request.get(
        'https://api.practicesoftwaretesting.com/products',
        {
            params: {
                sort: 'price,asc'
            }
        }
    );

    // Assert: check response status
    expect(response.status()).toBe(200);

    // Read response body
    const responseBody = await response.json();

    // Verify response structure
    expect(responseBody).toHaveProperty('data');
    expect(Array.isArray(responseBody.data)).toBe(true);
    expect(responseBody.data.length).toBeGreaterThan(0);

    // Extract product prices
    const prices = responseBody.data.map(
        (product: { price: number }) => product.price
    );

    // Verify every price is numeric
    for (const price of prices) {
        expect(typeof price).toBe('number');
        expect(Number.isFinite(price)).toBe(true);
    }

    // Verify prices are in ascending order
    for (let i = 1; i < prices.length; i++) {
        expect(prices[i]).toBeGreaterThanOrEqual(prices[i - 1]);
    }

});
