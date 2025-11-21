import { test, expect } from '@playwright/test';

test.describe('Large & Deep DOM Page Tests', () => {

  // Navigate to Large & Deep DOM page
  test.beforeEach(async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');
    await page.getByRole('link', { name: 'Large & Deep DOM' }).click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/large');
  });

  test('should display page headings and description', async ({ page }) => {
    // Verify main heading
    await expect(
      page.getByRole('heading', { level: 3, name: 'Large & Deep DOM' })).toBeVisible();

    // Verify description paragraph text exists
    await expect(
      page.getByText('Some pages have very large and deeply nested page layouts', { exact: false })).toBeVisible();

    // Verify section headings (avoid strict-mode conflict)
    await expect(
      page.getByRole('heading', { level: 4, name: 'No Siblings', exact: true })).toBeVisible();

    await expect(
      page.getByRole('heading', { level: 4, name: 'Siblings', exact: true })).toBeVisible();
  });

  test.only('should render a large table and expose deep cells correctly', async ({ page }) => {

    //Created a locator called table that targets a <table> element inside an element with class .example.
    const table = page.locator('.example table');

   //Creates another locator rows that finds all <tr> (table row) elements inside the <tbody> of that table.
   //So rows is basically all body rows of the big table.

    const rows = table.locator('tbody tr');

    // Table should be visible
    await expect(table).toBeVisible();

    // There should be at least some rows
    const rowCount = await rows.count();
    expect(rowCount).toBeGreaterThanOrEqual(1);

    // Check a few specific cells by text
    await expect(page.getByText('42.14')).toBeVisible();
    await expect(page.getByText('43.50')).toBeVisible();
    await expect(page.getByText('48.25')).toBeVisible();

    // Optional: check that each row has multiple columns
    const firstRowCells = rows.nth(0).locator('td');
    const firstRowCellCount = await firstRowCells.count();
    expect(firstRowCellCount).toBeGreaterThan(10); 
  });

// Explanation of the above table locators: 
//  `rows.nth(0).locator('td')` | Select first row’s cells  

    //   rows is a locator containing all table rows <tr>.
    //  .nth(0) grabs the first row (row index starts at 0).
    // .locator('td') finds all <td> cells inside that first row.


//  `.count()`                  | Count number of columns in that row                               
//  `.toBeGreaterThan(10)`      | Ensure the row is *wide enough* to be considered a large-deep DOM 


  test('should allow scrolling and still access a deep cell like 50.50', async ({ page }) => {
    // Scroll to the bottom of the page
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

    // The deep cell text should still be visible and accessible
    const deepCell = page.getByText('50.50');
    await expect(deepCell).toBeVisible();
  });

});


// 1. Test 1: Verifies the page title, description, and both section headings (“No Siblings” and “Siblings”) are visible.
// 2. Test 2: Confirms the large table is rendered, has multiple rows/columns, and deep cells like `42.14`, `43.50`, and `48.25` are visible.
// 3. Test 3: Ensures scrolling works and the deepest table cell `50.50` remains visible after scrolling to the bottom.
