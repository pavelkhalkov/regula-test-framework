import { BasePage } from './basePage';

export class HomePage extends BasePage {
  constructor(page) {
    super(page);

    // Homepage elements
    this.mainHeading = page.getByRole('heading', { name: 'Regula Face SDK Web API' });
    this.versionInfo = page.getByText('Version: 7.2.599.1453');

    // Navigation tabs
    this.faceDetectionNavTab = page.locator("//div[.='Face detection']");
    this.faceImageQuality = page.getByText('Face image quality');

    // Tab elements
    this.requestTab = page.getByRole('tab', { name: 'Request' });
    this.responseTab = page.getByRole('tab', { name: 'Response' });
    this.resultsTab = page.getByRole('tab', { name: 'Results' });

    // Face Image Quality Tab elements
    this.takePhotoButton = page.locator("//span[text()='Take a photo']");
    this.uploadFileButton = page.getByText('Upload a file', { exact: true })
      this.settingsButton = page.getByRole('button', { name: 'Settings' });

    // Cookie banner
    this.cookieBannerAllButton = page.locator(
      '#CybotCookiebotDialogBodyLevelButtonLevelOptinAllowAll',
    );
  }

  async clickAllCookiesIfVisible() {
    if (await this.cookieBannerAllButton.isVisible()) {
      await this.cookieBannerAllButton.click();
    }
  }
}
