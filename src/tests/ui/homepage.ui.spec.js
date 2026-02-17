import { test, expect } from '@playwright/test';
import { HomePage } from '../../data/pages/homePage';

test.describe('[UI] Regula Face SDK Web API', () => {
  test('Should load homepage with heading and version', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.open();
    await homePage.clickAllCookiesIfVisible();
    await expect(homePage.mainHeading).toBeVisible();
    await expect(homePage.versionInfo).toBeVisible();
  });

  test('Should display Face image quality tab content', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.open();
    await homePage.clickAllCookiesIfVisible();
    await homePage.faceImageQuality.click();
    await expect(homePage.faceImageQuality).toBeVisible();
    await expect(homePage.takePhotoButton).toBeVisible();
  });
});
