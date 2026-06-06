// pages/BookPage.js
const { BasePage } = require('./BasePage');

class BookPage extends BasePage {
  constructor(page) {
    super(page);

    // Book detail / works page elements
    this.bookTitle       = page.locator('h1[itemprop="name"], h1.work-title, h1').first();
    this.authorLinks     = page.locator('a[href*="/authors/"]');
    this.subjectLinks    = page.locator('a[href*="/subjects/"]');
    this.description     = page.locator('#contentContainer .read-more__content, [itemprop="description"], .book-description');
    this.coverImage      = page.locator('img.cover, .cover img, img[alt*="cover"]').first();
    this.borrowBtn       = page.locator('a:has-text("Borrow"), a:has-text("Read"), .cta-btn').first();
    this.editionsList    = page.locator('.edition-item, .book-edition');
    this.editionsCount   = page.locator('a[href*="editions"], text=editions');
    this.publishYear     = page.locator('[itemprop="datePublished"], .publish-date');
    this.isbn            = page.locator('text=ISBN');
    this.notFoundMsg     = page.locator('text=Sorry, we couldn\'t find that page, text=404');
  }

  /** Navigate to a book/works page by its OL identifier */
  async gotoWork(workId) {
    await this.goto(`/works/${workId}`);
  }

  /** Navigate to a book by ISBN */
  async gotoISBN(isbn) {
    await this.goto(`/isbn/${isbn}`);
  }

  /** Navigate to a raw book path (e.g. /books/OL7353617M) */
  async gotoBook(bookId) {
    await this.goto(`/books/${bookId}`);
  }

  /** Check if the page looks like a valid book page (has a title and at least one author) */
  async isValidBookPage() {
    const title  = await this.bookTitle.isVisible();
    const author = await this.authorLinks.first().isVisible();
    return title && author;
  }
}

module.exports = { BookPage };
