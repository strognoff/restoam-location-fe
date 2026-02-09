import { test, expect } from '@playwright/test';

test('locations list loads', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Locations' })).toBeVisible();
  await expect(page.getByRole('main').getByRole('link', { name: 'Add Location' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Assets' })).toBeVisible();
});
