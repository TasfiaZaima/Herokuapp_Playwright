import { test, expect } from '@playwright/test';

test.describe('Add/Remove Elements Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');
    await page.getByRole('link', { name: 'Add/Remove Elements' }).click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/add_remove_elements/');
  });

  test('should add and remove elements correctly', async ({ page }) => {
    const ADD_COUNT = 6;
    const REMOVE_COUNT = 4;
    const EXPECTED_REMAINING = ADD_COUNT - REMOVE_COUNT;

    const addButton = page.getByRole('button', { name: 'Add Element' });
    const deleteButtons = page.locator('#elements button');

    // Step 1: Add elements
    for (let i = 0; i < ADD_COUNT; i++) {
      await addButton.click();
    }

    console.log(`Added ${ADD_COUNT} elements`);
    await expect(deleteButtons).toHaveCount(ADD_COUNT);

    // Step 2: Remove some elements
    for (let i = 0; i < REMOVE_COUNT; i++) {
      await deleteButtons.first().click();
    }

    console.log(`Removed ${REMOVE_COUNT} → ${EXPECTED_REMAINING} elements should remain`);
    await expect(deleteButtons).toHaveCount(EXPECTED_REMAINING);

    // Extra strong check: verify the remaining buttons are visible and say "Delete"
    await expect(deleteButtons).toHaveText(['Delete', 'Delete']);
    await expect(deleteButtons.first()).toBeVisible();
    await expect(deleteButtons.nth(1)).toBeVisible();
  });

  test('delete button should disappear when clicked', async ({ page }) => {
    const addButton = page.getByRole('button', { name: 'Add Element' });
    const deleteButtons = page.locator('#elements button');

    await addButton.click();
    await expect(deleteButtons).toHaveCount(1);
    await expect(deleteButtons.first()).toHaveText('Delete');

    await deleteButtons.first().click();

    await expect(deleteButtons).toHaveCount(0);
    console.log('Delete button successfully disappeared');
  });
});