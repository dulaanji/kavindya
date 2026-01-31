import { test, expect } from '@playwright/test';

test('Greeting Standard - Afternoon', async ({ page }) => {
  await page.goto('http://localhost:3000');

  await page.fill('#messageInput', 'ඔයාට සුබ දහවලක්');
  await page.click('#submitBtn');

  const output = await page.textContent('#outputText');
  expect(output).toContain('සුබ දහවලක්');
});
