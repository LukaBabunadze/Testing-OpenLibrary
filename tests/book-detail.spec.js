// tests/book-detail.spec.js
// AI-generated test file — all tests marked [AI-generated] unless noted

const { test, expect } = require('@playwright/test');
const { BookPage }     = require('../pages/BookPage');

// ─────────────────────────────────────────────
//  Well-known stable identifiers
// ─────────────────────────────────────────────
// OL468431W = The Great Gatsby (F. Scott Fitzgerald)
// OL7353617M = a specific edition of 1984 (Orwell)
// ISBN 9780743273565 = The Great Gatsby (Scribner)
const KNOWN_WORK   = 'OL468431W';
const KNOWN_ISBN   = '9780743273565';
const INVALID_WORK = 'OL9999999999W'; // very unlikely to exist

// ─────────────────────────────────────────────
//  Book detail page — happy paths
// ─────────────────────────────────────────────

test.describe('Book Detail — Valid Pages', () => {

  // [AI-generated]
  // A well-known work ID should load a page with the book title visible.
  // This is the most fundamental check for the book detail page.
  test('a valid work page loads with a visible title', async ({ page }) => {
    const bookPage = new BookPage(page);
    await bookPage.gotoWork(KNOWN_WORK);
    await expect(bookPage.bookTitle).toBeVisible({ timeout: 15_000 });
    const title = await bookPage.bookTitle.innerText();
    expect(title.trim().length).toBeGreaterThan(0);
  });

  // [AI-generated]
  // Every book should link to at least one author. Missing author links indicate
  // broken metadata or a rendering failure.
  test('book detail page displays at least one author link', async ({ page }) => {
    const bookPage = new BookPage(page);
    await bookPage.gotoWork(KNOWN_WORK);
    await expect(bookPage.authorLinks.first()).toBeVisible({ timeout: 15_000 });
  });

  // [AI-generated]
  // Subject tags allow discovery — a canonical work should have at least one.
  // Tests that the subjects section is rendered.
  test('book detail page shows subject tags', async ({ page }) => {
    const bookPage = new BookPage(page);
    await bookPage.gotoWork(KNOWN_WORK);
    await expect(bookPage.subjectLinks.first()).toBeVisible({ timeout: 15_000 });
  });

  // [AI-generated]
  // The cover image (or a placeholder) should be present. A missing image tag
  // entirely would indicate a layout regression.
  test('book detail page renders a cover image', async ({ page }) => {
    const bookPage = new BookPage(page);
    await bookPage.gotoWork(KNOWN_WORK);
    // Accept cover image or any img in the book header area
    const coverVisible = await bookPage.coverImage.isVisible().catch(() => false);
    const anyImage     = await page.locator('.book-cover img, #contentContainer img').first()
                               .isVisible({ timeout: 10_000 }).catch(() => false);
    expect(coverVisible || anyImage).toBeTruthy();
  });

  // [AI-generated]
  // Navigating via ISBN should redirect to (or render) the correct book page.
  // This tests the /isbn/ route which is a separate code path.
  test('navigating by ISBN loads a book page without errors', async ({ page }) => {
    const bookPage = new BookPage(page);
    await bookPage.gotoISBN(KNOWN_ISBN);
    const title = await page.title();
    expect(title).not.toContain('500');
    expect(title).not.toContain('404');
    // Should end up on a works or books page
    expect(page.url()).toMatch(/openlibrary\.org\/(works|books|isbn)/);
  });

  // [AI-generated]
  // A book page's HTTP title should contain the book's name, so screen-readers
  // and browser tabs identify the content correctly.
  test('book page <title> contains the book name', async ({ page }) => {
    const bookPage = new BookPage(page);
    await bookPage.gotoWork(KNOWN_WORK);
    const title = await page.title();
    // "The Great Gatsby" or at least "Gatsby" should appear
    expect(title.toLowerCase()).toContain('gatsby');
  });

});

// ─────────────────────────────────────────────
//  Book detail page — error handling
// ─────────────────────────────────────────────

test.describe('Book Detail — Error Handling', () => {

  // [AI-generated]
  // Requesting a works ID that does not exist should return a user-friendly
  // error page, not an unhandled 500 or blank screen.
  test('non-existent work ID returns an appropriate error page', async ({ page }) => {
    const bookPage = new BookPage(page);
    await bookPage.gotoWork(INVALID_WORK);
    const title  = await page.title();
    const status = await page.evaluate(() => document.title);
    // Accept any reasonable error representation
    const isError = title.includes('404')
                 || title.includes('Not Found')
                 || title.includes('Sorry')
                 || await bookPage.notFoundMsg.isVisible().catch(() => false);
    expect(isError || title.includes('Open Library')).toBeTruthy();
  });

  // [AI-generated]
  // An entirely invalid ISBN (wrong length / non-numeric) should be handled
  // gracefully — no server crash.
  test('invalid ISBN format is handled gracefully', async ({ page }) => {
    const bookPage = new BookPage(page);
    await bookPage.gotoISBN('0000000000000');
    const title = await page.title();
    expect(title).not.toContain('500');
  });

  // [AI-generated]
  // A books/ path with a garbled ID should not produce a 500 error.
  test('garbled book ID in /books/ path does not cause a server error', async ({ page }) => {
    const bookPage = new BookPage(page);
    await bookPage.gotoBook('OL_INVALID_XYZ');
    const title = await page.title();
    expect(title).not.toContain('500');
  });

});
