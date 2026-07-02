// @ts-nocheck
import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('spinbutton', { name: 'First Number' }).click();
  await page.getByRole('spinbutton', { name: 'First Number' }).fill('3');
  await page.getByRole('spinbutton', { name: 'Second Number' }).click();
  await page.getByRole('spinbutton', { name: 'Second Number' }).fill('5');
  await page.getByRole('button', { name: 'Calculate' }).click();
  await expect(page.locator('#result')).toContainText('Sum: 8');
});