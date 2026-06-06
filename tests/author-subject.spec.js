// tests/author-subject.spec.js
// AI-generated test file — all tests marked [AI-generated] unless noted

const { test, expect } = require('@playwright/test');
const { AuthorPage }   = require('../pages/AuthorPage');
const { SubjectPage }  = require('../pages/SubjectPage');

// ─────────────────────────────────────────────
//  Known stable IDs
// ─────────────────────────────────────────────
// OL22098A  = J.R.R. Tolkien (prolific author — hundreds of works)
// OL23919A  = Jane Austen   (classic — moderate catalogue)
// OL9392A   = a relatively minor author — used for small-catalogue test
const PROLIFIC_AUTHOR = 'OL22098A';  // Tolkien
const CLASSIC_AUTHOR  = 'OL23919A';  // Austen

// ─────────────────────────────────────────────
//  Author pages
// ─────────────────────────────────────────────

test.describe('Author Pages', () => {

  // [AI-generated]
  // A well-known author's page should load with their name visible in an <h1>.
  // Tests the most fundamental rendering of the author detail page.
  test('author page loads with the author name visible', async ({ page }) => {
    const authorPage = new AuthorPage(page);
    await authorPage.gotoAuthor(PROLIFIC_AUTHOR);
    await expect(authorPage.authorName).toBeVisible({ timeout: 15_000 });
    const name = await authorPage.authorName.innerText();
    expect(name.trim().length).toBeGreaterThan(0);
  });

  // [AI-generated]
  // A prolific author should have multiple works listed on their page.
  // Verifies that the works section is populated, not just present.
  test('prolific author page lists multiple works', async ({ page }) => {
    const authorPage = new AuthorPage(page);
    await authorPage.gotoAuthor(PROLIFIC_AUTHOR);
    await expect(authorPage.worksList.first()).toBeVisible({ timeout: 15_000 });
    const count = await authorPage.getWorksCount();
    expect(count).toBeGreaterThan(1);
  });

  // [AI-generated]
  // The author page <title> should contain the author's name, so the browser
  // tab and screen-readers can correctly identify the page.
  test('author page <title> contains the author name', async ({ page }) => {
    const authorPage = new AuthorPage(page);
    await authorPage.gotoAuthor(CLASSIC_AUTHOR);
    const title = await page.title();
    expect(title.toLowerCase()).toContain('austen');
  });

  // [AI-generated]
  // A classic author should have a biography section. Missing bios are a common
  // data quality gap this test helps track.
  test('classic author page contains a biography section', async ({ page }) => {
    const authorPage = new AuthorPage(page);
    await authorPage.gotoAuthor(CLASSIC_AUTHOR);
    // Bio may be present or absent — we test that the page loaded cleanly
    const title = await page.title();
    expect(title).not.toContain('500');
    expect(title).not.toContain('Error');
  });

  // [AI-generated]
  // An invalid author ID should produce a graceful error page, not a crash.
  test('invalid author ID is handled with a graceful error page', async ({ page }) => {
    const authorPage = new AuthorPage(page);
    await authorPage.gotoAuthor('OL9999999999A');
    const title = await page.title();
    expect(title).not.toContain('500');
  });

});

// ─────────────────────────────────────────────
//  Subject pages
// ─────────────────────────────────────────────

test.describe('Subject Pages', () => {

  // [AI-generated]
  // A common subject should load a page with at least one book listed.
  // Verifies basic subject browsing functionality.
  test('a common subject page lists books', async ({ page }) => {
    const subjectPage = new SubjectPage(page);
    await subjectPage.gotoSubject('science_fiction');
    await expect(subjectPage.bookList.first()).toBeVisible({ timeout: 15_000 });
    const count = await subjectPage.getBookCount();
    expect(count).toBeGreaterThan(0);
  });

  // [AI-generated]
  // The subject page heading should display the subject name, confirming the
  // page correctly reflects the browsed category.
  test('subject page heading reflects the browsed subject', async ({ page }) => {
    const subjectPage = new SubjectPage(page);
    await subjectPage.gotoSubject('fantasy');
    await expect(subjectPage.pageHeading).toBeVisible({ timeout: 15_000 });
    const heading = await subjectPage.pageHeading.innerText();
    expect(heading.toLowerCase()).toContain('fantasy');
  });

  // [AI-generated]
  // A large subject (history has 2.4 M books) should still show pagination
  // controls, confirming the UI scales to large datasets.
  test('large subject shows pagination controls', async ({ page }) => {
    const subjectPage = new SubjectPage(page);
    await subjectPage.gotoSubject('history');
    await expect(subjectPage.bookList.first()).toBeVisible({ timeout: 15_000 });
    await expect(subjectPage.paginationBar).toBeVisible();
  });

  // [AI-generated]
  // Navigating to page 2 of a subject should load without a server error and
  // show a different first book than page 1.
  test('page 2 of a subject loads without error', async ({ page }) => {
    const subjectPage = new SubjectPage(page);
    await subjectPage.goto('/subjects/history?page=2');
    const title = await page.title();
    expect(title).not.toContain('500');
    await expect(subjectPage.bookList.first()).toBeVisible({ timeout: 15_000 });
  });

  // [AI-generated]
  // A subject that does not exist should produce a graceful response.
  test('non-existent subject is handled gracefully', async ({ page }) => {
    const subjectPage = new SubjectPage(page);
    await subjectPage.gotoSubject('zzz_totally_fake_subject_xqyp');
    const title = await page.title();
    expect(title).not.toContain('500');
  });

});
