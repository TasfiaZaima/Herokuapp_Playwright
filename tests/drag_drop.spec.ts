import { test, expect } from '@playwright/test';

// Slow motion only for this test file
test.setTimeout(100000);
test.slow(); 

test.describe('Drag and Drop Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');
    await page.getByRole('link', { name: 'Drag and Drop' }).click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/drag_and_drop');
  });

  test('should swap Column A and Column B when dragging A to B', async ({ page }) => {
    const columnA = page.locator('#column-a');
    const columnB = page.locator('#column-b');

    // Initial state
    await expect(columnA).toContainText('A');
    await expect(columnB).toContainText('B');
    console.log('Initial: A is in left column, B is in right');

    // Perform drag and drop
    await columnA.dragTo(columnB);

    // Final state – they should be swapped
    await expect(columnA).toContainText('B');
    await expect(columnB).toContainText('A');

    console.log('Success: Columns swapped! A → B position, B → A position');
  });

  // Test dragging B back to A 
  test('should swap back when dragging B to A', async ({ page }) => {
    const columnA = page.locator('#column-a');
    const columnB = page.locator('#column-b');

    // First swap A → B
    await columnA.dragTo(columnB);
    await expect(columnA).toContainText('B');
    await expect(columnB).toContainText('A');

    // Now swap back B → A
    await columnB.dragTo(columnA);

    // Should be back to original
    await expect(columnA).toContainText('A');
    await expect(columnB).toContainText('B');

    console.log('Round-trip successful: back to original state');
  });
});