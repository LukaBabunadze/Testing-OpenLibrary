// pages/HomePage.js
const { BasePage } = require('./BasePage');

class HomePage extends BasePage {
  constructor(page) {
    super(page);

    // Homepage-specific elements
    this.heroSection      = page.locator('h2:has-text("Welcome to Open Library")');
    this.subjectLinks     = page.locator('.subjects a, a[href*="/subjects/"]');
    this.browseSubjects   = page.locator('a[href="/subjects"]');
    this.carouselSection  = page.locator('.carousel, [class*="carousel"]');
    this.statsSection     = page.locator('text=Around the Library');
    this.recentChanges    = page.locator('a[href="/recentchanges"]');
    this.advancedSearch   = page.locator('a[href*="advancedsearch"]').first();
    this.randomBook       = page.locator('a[href="/random"]');
  }

  async open() {
    await this.goto('/');
  }
}

module.exports = { HomePage };
