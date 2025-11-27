import { test, expect } from '@playwright/test';

test.describe('Multiple Windows Page Tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/');
        await page.getByRole('link', { name: 'Multiple Windows' }).click();
        await expect(page).toHaveURL('https://the-internet.herokuapp.com/windows');
    });

    test('should open a new window and verify its content', async ({ page, context }) => {
        // Click link and listen for new tab
        const newPagePromise = context.waitForEvent('page');
        await page.getByRole('link', { name: 'Click Here' }).click();
        const newPage = await newPagePromise;

        // Wait for the new page to load content
        await newPage.waitForLoadState('domcontentloaded');

        // Validate heading in the new tab
        const newPageHeading = newPage.locator('h3');
        await expect(newPageHeading).toBeVisible();
        await expect(newPageHeading).toHaveText('New Window');

        // Return to the main window and check its content
        const mainHeading = page.locator('h3');
        await expect(mainHeading).toBeVisible();
        await expect(mainHeading).toHaveText('Opening a new window');

        // Optionally close the new tab to clean up
        await newPage.close();
    });

});
