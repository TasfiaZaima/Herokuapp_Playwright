import { test, expect } from '@playwright/test';

test.describe('Notification Messages Page Tests', () => {
    const expectedMessages = [
        'Action successful',
        'Action unsuccessful, please try again',  // Corrected the typo here
        'Action unsuccessful'
    ];

    test.beforeEach(async ({ page }) => {
        // Navigate to the Notification Messages page
        await page.goto('https://the-internet.herokuapp.com/');
        await page.getByRole('link', { name: 'Notification Messages' }).click();
        await expect(page).toHaveURL('https://the-internet.herokuapp.com/notification_message_rendered');
    });

    test('should display a valid notification message after clicking the link', async ({ page }) => {
        // Step 1: Click the "Click here" link
        const clickHereLink = page.locator('a[href="/notification_message"]');
        await clickHereLink.click();

        // Step 2: Wait for the notification to appear and validate its content
        const notificationMessage = page.locator('#flash');
        await expect(notificationMessage).toBeVisible();

        // Extract the message text and strip out unwanted parts (e.g., the '×' close button)
        let messageText = await notificationMessage.textContent();
        messageText = (messageText ?? '').replace('×', '').trim();  // Removing close button and trimming whitespace


        // Validate the message text without the close button
        expect(expectedMessages).toContain(messageText);

        console.log('Notification message displayed correctly');
    });

    test('should display a valid notification message after multiple clicks', async ({ page }) => {
        // Repeat the click and validation process 5 times
        for (let i = 1; i <= 5; i++) {
            console.log(`Click #${i}: Click the link and verify notification message`);

            // Step 1: Click the "Click here" link
            const clickHereLink = page.locator('a[href="/notification_message"]');
            await clickHereLink.click();

            // Step 2: Wait for the notification to appear and validate its content
            const notificationMessage = page.locator('#flash');
            await expect(notificationMessage).toBeVisible();

            // Extract the message text and strip out unwanted parts (e.g., the '×' close button)
            let messageText = await notificationMessage.textContent();
            messageText = (messageText ?? '').replace('×', '').trim();  // Removing close button and trimming whitespace

            // Validate the message text without the close button
            expect(expectedMessages).toContain(messageText);
        }

        console.log('All notifications verified after multiple clicks');
    });
});
