import { test, expect } from '@playwright/test';

// ---------------------------------------------
// GROUP 1: Exact coordinate verification
// ---------------------------------------------
test.describe('Geolocation Page Tests - Exact Coordinates', () => {

  test.use({
    geolocation: { latitude: 48.3794, longitude: 31.1656 },
    permissions: ['geolocation'],
  });

  test.beforeEach(async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');
    await page.getByRole('link', { name: 'Geolocation' }).click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/geolocation');
  });

  test('should display the configured exact coordinates', async ({ page }) => {
    await page.getByRole('button', { name: 'Where am I?' }).click();

    const latitude = page.locator('#lat-value');
    const longitude = page.locator('#long-value');

    await expect(latitude).toBeVisible();
    await expect(longitude).toBeVisible();

    await expect(latitude).toContainText('48.3794');
    await expect(longitude).toContainText('31.1656');
  });

});


// ---------------------------------------------
// GROUP 2: Generic coordinate validation (any country)
// ---------------------------------------------
test.describe('Geolocation Page Tests - Valid Coordinates Only', () => {

  test.use({
    geolocation: { latitude: 10, longitude: 20 }, // can be anything
    permissions: ['geolocation'],
  });

  test.beforeEach(async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');
    await page.getByRole('link', { name: 'Geolocation' }).click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/geolocation');
  });

  test('should display valid latitude & longitude (any location accepted)', async ({ page }) => {
    await page.getByRole('button', { name: 'Where am I?' }).click();

    const latitudeLocator = page.locator('#lat-value');
    const longitudeLocator = page.locator('#long-value');

    await expect(latitudeLocator).toBeVisible();
    await expect(longitudeLocator).toBeVisible();

    const latText = (await latitudeLocator.textContent())?.trim() ?? '';
    const longText = (await longitudeLocator.textContent())?.trim() ?? '';

    expect(latText).not.toBe('');
    expect(longText).not.toBe('');

    const latNumber = Number(latText);
    const longNumber = Number(longText);

    expect(Number.isNaN(latNumber)).toBeFalsy();
    expect(Number.isNaN(longNumber)).toBeFalsy();

    expect(latNumber).toBeGreaterThanOrEqual(-90);
    expect(latNumber).toBeLessThanOrEqual(90);
    expect(longNumber).toBeGreaterThanOrEqual(-180);
    expect(longNumber).toBeLessThanOrEqual(180);
  });

});
