// pages/BasePage.js
// Base Page Object — shared selectors and helpers used by all page objects

class BasePage {
  constructor(page) {
    this.page = page;

    // Shared nav selectors present on every page
    this.searchInput    = page.locator('input[name="q"]');
    this.searchTypeSelect = page.locator('select[name="mode"]');
    this.searchButton   = page.locator('button[type="submit"], input[type="submit"]').first();
    this.navLogo        = page.locator('a.logo, a[href="/"]').first();
    this.navBrowseMenu  = page.locator('text=Browse Menu').first();
  }

  /** Navigate to any path under openlibrary.org */
  async goto(path = '/') {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  /** Get the current page <title> text */
  async getTitle() {
    return this.page.title();
  }

  /** Submit a search from any page */
  async search(query, type = 'all') {
    await this.searchInput.fill(query);
    if (type !== 'all') {
      await this.searchTypeSelect.selectOption(type);
    }
    await Promise.all([
      this.page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
      this.searchButton.click(),
    ]);
  }
}

module.exports = { BasePage };
