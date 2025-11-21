import { test, expect } from '@playwright/test';

test.describe('Infinite Scroll Page Tests', () => {

  // Navigate to Infinite Scroll page
  test.beforeEach(async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');
    await page.getByRole('link', { name: 'Infinite Scroll' }).click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/infinite_scroll');
  });

  test('should load new paragraphs when scrolling down', async ({ page }) => {
    // The site adds new paragraphs with class `.jscroll-added`
    const paragraphs = page.locator('.jscroll-added');

    // Wait for initial batch (it might be zero, so no expectation here)
    await page.waitForTimeout(1000);

    let previousCount = await paragraphs.count();
    console.log(`Initial paragraph count: ${previousCount}`);

    const scrollTimes = 3;

    for (let i = 1; i <= scrollTimes; i++) {
      console.log(`--- Scroll #${i} ---`);

      // Scroll down
      await page.evaluate(() => window.scrollBy(0, window.innerHeight));
      
      // Give content time to load
      await page.waitForTimeout(1500);

      const currentCount = await paragraphs.count();
      console.log(`Paragraph count after scroll ${i}: ${currentCount}`);

      // At least one NEW paragraph should appear
      expect(currentCount).toBeGreaterThan(previousCount);

      previousCount = currentCount;
    }

    const finalCount = await paragraphs.count();
    console.log(`Final paragraph count: ${finalCount}`);

    expect(finalCount).toBeGreaterThan(0);
  });

});
