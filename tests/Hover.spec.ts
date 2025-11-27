import { test, expect } from '@playwright/test';

test.describe('Hovers Page Tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/');
        await page.getByRole('link', { name: 'Hovers' }).click();
        await expect(page).toHaveURL('https://the-internet.herokuapp.com/hovers');
    });

    test('should display caption for the first figure when hovered', async ({ page }) => {
        const firstFigure = page.locator('.figure').nth(0);
        const firstCaption = firstFigure.locator('.figcaption h5');

        await firstFigure.hover();
        await expect(firstCaption).toBeVisible();
        await expect(firstCaption).toHaveText('name: user1');
    });

    test('should display caption for the second figure when hovered', async ({ page }) => {
        const secondFigure = page.locator('.figure').nth(1);
        const secondCaption = secondFigure.locator('.figcaption h5');

        await secondFigure.hover();
        await expect(secondCaption).toBeVisible();
        await expect(secondCaption).toHaveText('name: user2');
    });

    test('should display caption for the third figure when hovered', async ({ page }) => {
        const thirdFigure = page.locator('.figure').nth(2);
        const thirdCaption = thirdFigure.locator('.figcaption h5');

        await thirdFigure.hover();
        await expect(thirdCaption).toBeVisible();
        await expect(thirdCaption).toHaveText('name: user3');
    });

});