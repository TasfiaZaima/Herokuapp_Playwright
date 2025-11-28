import { test, expect } from '@playwright/test';

test.describe('Entry Ad Page Tests', () => {

    test.beforeEach(async ({ page }) => {
        // Navigate to the Entry Ad page
        await page.goto('https://the-internet.herokuapp.com/');
        await page.getByRole('link', { name: 'Entry Ad' }).click();
        await expect(page).toHaveURL('https://the-internet.herokuapp.com/entry_ad');
    });

    /**
     * Test: Modal should appear when the page loads
     */
    test('should display modal on page load', async ({ page }) => {
        // Wait for the modal to appear and verify its visibility
        const modal = page.locator('#modal');
        await expect(modal).toBeVisible();
        console.log('Modal successfully appeared on page load');
    });
});
