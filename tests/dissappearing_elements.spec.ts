// tests/disappearing-elements.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Disappearing Elements Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');
    await page.getByRole('link', { name: 'Disappearing Elements' }).click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/disappearing_elements');
  });

  test('should always show Home, About, Contact Us, and Portfolio', async ({ page }) => {
    const menuItems = page.locator('ul li a');

    console.log('Checking core menu items are always visible...');

    await expect(menuItems.filter({ hasText: 'Home' })).toBeVisible();
    await expect(menuItems.filter({ hasText: 'About' })).toBeVisible();
    await expect(menuItems.filter({ hasText: 'Contact Us' })).toBeVisible();
    await expect(menuItems.filter({ hasText: 'Portfolio' })).toBeVisible();

    console.log('All core menu items (Home, About, Contact Us, Portfolio) are present');
  });

  test('should eventually show Gallery after a few reloads', async ({ page }) => {
    const galleryItem = page.locator('a', { hasText: 'Gallery' });

    console.log('Reloading page until Gallery appears (max 10 tries)...');

    let found = false;
    for (let i = 1; i <= 10; i++) {
      if (await galleryItem.isVisible().catch(() => false)) {
        console.log(`Gallery found on attempt #${i}!`);
        found = true;
        break;
      }

      console.log(`Gallery not visible → reloading... (attempt ${i}/10)`);
      await page.reload();
      await page.waitForLoadState('networkidle');
    }

    expect(found, 'Gallery should appear after a few reloads').toBe(true);
    await expect(galleryItem).toBeVisible();

    console.log('Success: Gallery menu item appeared!');
  });
});