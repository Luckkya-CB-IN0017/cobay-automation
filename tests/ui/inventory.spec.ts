import { test, expect } from '@playwright/test';

test('inventory shows 6 products', async ({ page }) => {
  await page.goto('/inventory.html');
  await expect(page.locator('.inventory_item')).toHaveCount(6);
});