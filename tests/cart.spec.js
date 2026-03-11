// @ts-check
import { test, expect } from '@playwright/test';

// credentials taken from the login page text
const USER = 'rahulshettyacademy';
const PASS = 'Learning@830$3mK2';

// Helper to perform login
async function login(page) {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  await page.fill('#username', USER);
  await page.fill('#password', PASS);
  await page.click('#signInBtn');
  // wait for redirect to shop
  await page.waitForURL('**/shop');
}

test('add iphone X to cart and verify', async ({ page }) => {
  await login(page);

  // click the "Add" button for iphone X
  const card = page.locator('h4.card-title:has-text("iphone X")').first();
  await card.locator('..').locator('..').locator('button').click();

  // navigate to checkout and verify cart contents
  await page.click('text=Checkout');
  await page.waitForTimeout(500); // allow table to render

  // ensure the product name appears in the table
  const cartText = await page.locator('table').innerText();
  expect(cartText).toContain('iphone X');

  // check that the total is present & nonzero
  const totalRow = await page.locator('tr').nth(2).innerText();
  expect(totalRow).toMatch(/Total\s+₹\.?\s*\d+/);
});