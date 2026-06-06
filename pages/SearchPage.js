// pages/SearchPage.js
const { BasePage } = require('./BasePage');

class SearchPage extends BasePage {
  constructor(page) {
    super(page);

    // Search-results page elements
    this.resultsHeader   = page.locator('h1, [data-ol-link-track="SearchPage|header"]').first();
    this.resultItems     = page.locator('.searchResultItem, li.searchResult');
    this.resultTitles    = page.locator('.bookTitle, h3.booktitle');
    this.resultAuthors   = page.locator('.bookauthor, .search-results-authors');
    this.paginationBar   = page.locator('.pagination, nav[aria-label="Pagination"]');
    this.nextPageBtn     = page.locator('a[rel="next"], .pagination a:has-text("Next")');
    this.prevPageBtn     = page.locator('a[rel="prev"], .pagination a:has-text("Previous")');
    this.noResultsMsg    = page.locator('text=No results, text=0 Results');
    this.resultCount     = page.locator('.search-results-stats, [data-testid="result-count"]');
    this.sortDropdown    = page.locator('select[name="sort"]');
  }

  /** Navigate directly to a search URL */
  async gotoSearch(query, page = 1, type = '') {
    const params = new URLSearchParams({ q: query, page: String(page) });
    if (type) params.set('mode', type);
    await this.goto(`/search?${params.toString()}`);
  }

  /** Return number of result items visible on the page */
  async getResultCount() {
    return this.resultItems.count();
  }

  /** Return the text of the first result title */
  async getFirstResultTitle() {
    return this.resultTitles.first().innerText();
  }

  /** Click the next-page button */
  async goToNextPage() {
    await Promise.all([
      this.page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
      this.nextPageBtn.click(),
    ]);
  }

  /** Click the previous-page button */
  async goToPrevPage() {
    await Promise.all([
      this.page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
      this.prevPageBtn.click(),
    ]);
  }

  /** Click the first search result and return the resulting URL */
  async clickFirstResult() {
    const firstLink = this.resultItems.first().locator('a').first();
    const [response] = await Promise.all([
      this.page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
      firstLink.click(),
    ]);
    return this.page.url();
  }
}

module.exports = { SearchPage };
