// pages/SubjectPage.js
const { BasePage } = require('./BasePage');

class SubjectPage extends BasePage {
  constructor(page) {
    super(page);

    // Subject browsing page elements
    this.pageHeading     = page.locator('h1, h2.subject-name').first();
    this.bookList        = page.locator('.searchResultItem, li.searchResult, .book-item');
    this.paginationBar   = page.locator('.pagination');
    this.nextPageBtn     = page.locator('a[rel="next"], .pagination a:has-text("Next")');
    this.prevPageBtn     = page.locator('a[rel="prev"], .pagination a:has-text("Previous")');
    this.ebookToggle     = page.locator('input[name="ebooks"], a:has-text("eBooks only")');
    this.subjectLinks    = page.locator('a[href*="/subjects/"]');
    this.noResultsMsg    = page.locator('text=No books found');
  }

  /** Navigate to a subject page */
  async gotoSubject(subject) {
    await this.goto(`/subjects/${encodeURIComponent(subject)}`);
  }

  /** Return number of book items listed */
  async getBookCount() {
    return this.bookList.count();
  }
}

module.exports = { SubjectPage };
