// pages/AuthorPage.js
const { BasePage } = require('./BasePage');

class AuthorPage extends BasePage {
  constructor(page) {
    super(page);

    // Author page elements
    this.authorName      = page.locator('h1[itemprop="name"], h1.author-name, h1').first();
    this.authorBio       = page.locator('[itemprop="description"], .author-bio, .about');
    this.authorPhoto     = page.locator('img.author-photo, .author-image img').first();
    this.worksList       = page.locator('.searchResultItem, li.searchResult, .work-item');
    this.worksCount      = page.locator('text=works, [data-testid="work-count"]').first();
    this.birthDate       = page.locator('text=Born, [itemprop="birthDate"]').first();
    this.deathDate       = page.locator('text=Died, [itemprop="deathDate"]').first();
    this.paginationBar   = page.locator('.pagination');
    this.nextPageBtn     = page.locator('a[rel="next"], .pagination a:has-text("Next")');
  }

  /** Navigate to an author page by OL author ID */
  async gotoAuthor(authorId) {
    await this.goto(`/authors/${authorId}`);
  }

  /** Return number of works listed */
  async getWorksCount() {
    return this.worksList.count();
  }
}

module.exports = { AuthorPage };
