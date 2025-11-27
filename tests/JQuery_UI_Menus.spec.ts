import { test, expect } from '@playwright/test';

test.describe('jQuery UI Menu Tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/');
        await page.getByRole('link', { name: 'JQuery UI Menus' }).click();
        await expect(page).toHaveURL('https://the-internet.herokuapp.com/jqueryui/menu');
    });

    test('should download Excel file via menu navigation', async ({ page }) => {

        // Hover over Enabled menu
        await page.getByRole('link', { name: 'Enabled' }).hover();

        // Hover over Downloads menu (submenu)
        await page.getByRole('link', { name: 'Downloads' }).hover();

        // Wait for download event
        const downloadPromise = page.waitForEvent('download');

        // Click Excel option (it becomes visible only after hover)
        await page.getByRole('link', { name: 'Excel' }).click();

        const download = await downloadPromise;
        const fileName = download.suggestedFilename();

        console.log(`Downloaded file: ${fileName}`);
        expect(fileName).toContain('.xls'); // Validate file type
    });

});

