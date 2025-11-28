import { test, expect } from '@playwright/test';

test.describe('Context Menu Page Tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/');
        await page.getByRole('link', { name: 'Context Menu' }).click();
        await expect(page).toHaveURL('https://the-internet.herokuapp.com/context_menu');
    });

    test('should display alert with context menu message', async ({ page }) => {
        // Step 1: Set up the expectation for the alert
        const expectedAlertText = 'You selected a context menu';

        // Set up a listener to capture the dialog (alert)
        page.once('dialog', async (dialog) => {
            // Assert that the message in the dialog is what we expect
            await expect(dialog.message()).toBe(expectedAlertText);
            await dialog.accept(); // Accept the dialog
        });

        // Step 2: Trigger the context menu
        const contextMenuElement = page.locator('#hot-spot');
        await contextMenuElement.click({ button: 'right' });

        // Step 3: Wait for the dialog to appear and validate
        console.log('Successfully triggered context menu and received correct alert message');
    });
});
