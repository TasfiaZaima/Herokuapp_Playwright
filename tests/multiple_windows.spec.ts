// import { test, expect } from '@playwright/test';

// test.describe('Multiple Windows Page Tests', () => {

//     test.beforeEach(async ({ page }) => {
//         await page.goto('https://the-internet.herokuapp.com/');
//         await page.getByRole('link', { name: 'Multiple Windows' }).click();
//         await expect(page).toHaveURL('https://the-internet.herokuapp.com/windows');
//     });

//     test('should open a new window and verify its content', async ({ page }) => {
//         // Verify main page heading
//         const mainHeading = page.locator('h3');
//         await expect(mainHeading).toHaveText('Opening a new window');

//         // Click link and wait for the new window (popup) to open
//         const [newPage] = await Promise.all([
//             page.waitForEvent('popup'),
//             page.getByRole('link', { name: 'Click Here' }).click(),
//         ]);

//         // Check content of the new window
//         await expect(newPage).toHaveURL(/\/windows\/new/);
//         await expect(newPage.locator('h3')).toHaveText('New Window');

//         // Bring main page back to front and re-verify its content
//         await page.bringToFront();
//         await expect(mainHeading).toHaveText('Opening a new window');
//     });

// });

import { test, expect } from '@playwright/test';

test.describe('Multiple Windows Page Tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/');
        await page.getByRole('link', { name: 'Multiple Windows' }).click();
        await expect(page).toHaveURL('https://the-internet.herokuapp.com/windows');
    });

    test('should open a new window and verify its content', async ({ page }) => {
        // Verify main page heading
        const mainHeading = page.locator('h3');
        await expect(mainHeading).toHaveText('Opening a new window');

        // Click link and wait for popup window
        const [newPage] = await Promise.all([
            page.waitForEvent('popup'),
            page.getByRole('link', { name: 'Click Here' }).click(),
        ]);

        // Validate new window
        await expect(newPage).toHaveURL(/\/windows\/new/);
        await expect(newPage.locator('h3')).toHaveText('New Window');

        // Close the new page (important!)
        await newPage.close();

        // Bring main page back to front and re-verify content
        await page.bringToFront();
        await expect(mainHeading).toHaveText('Opening a new window');
    });

});
