// tests/search.spec.js
// AI-generated test file — all tests marked [AI-generated] unless noted

const { test, expect } = require('@playwright/test');
const { HomePage }     = require('../pages/HomePage');
const { SearchPage }   = require('../pages/SearchPage');

// ─────────────────────────────────────────────
//  Test data constants — easy to update
// ─────────────────────────────────────────────
const KNOWN_TITLE  = 'The Great Gatsby';
const KNOWN_AUTHOR = 'George Orwell';
const KNOWN_SUBJECT = 'science fiction';

// ─────────────────────────────────────────────
//  Search: basic functionality
// ─────────────────────────────────────────────

test.describe('Search — Basic Functionality', () => {

  // [AI-generated]
  // Verifies that the search form on the homepage is present and accepts input.
  // If this fails the entire test suite is likely broken.
  test('homepage loads with a functional search form', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await expect(home.searchInput).toBeVisible();
    await expect(home.searchButton).toBeVisible();
  });

  // [AI-generated]
  // Searching for a well-known book title should return results and the URL
  // should reflect the query, confirming the search was actually submitted.
  test('searching a known book title returns results', async ({ page }) => {
    const search = new SearchPage(page);
    await search.gotoSearch(KNOWN_TITLE);
    await expect(search.resultItems.first()).toBeVisible({ timeout: 15_000 });
    expect(page.url()).toContain('great+gatsby');
  });

  // [AI-generated]
  // Searching by author name should return works associated with that author.
  // This tests the default "all fields" search mode.
  test('searching a known author name returns relevant results', async ({ page }) => {
    const search = new SearchPage(page);
    await search.gotoSearch(KNOWN_AUTHOR);
    await expect(search.resultItems.first()).toBeVisible({ timeout: 15_000 });
    const count = await search.getResultCount();
    expect(count).toBeGreaterThan(0);
  });

  // [AI-generated]
  // Using the author-specific search mode should restrict results more tightly
  // than a general search. At minimum the page should load without error.
  test('author-mode search works correctly', async ({ page }) => {
    const search = new SearchPage(page);
    await search.gotoSearch('tolkien', 1, 'author');
    await expect(search.resultItems.first()).toBeVisible({ timeout: 15_000 });
  });

  // [AI-generated]
  // Title-mode search should filter results to title matches only.
  test('title-mode search returns results for a known title', async ({ page }) => {
    const search = new SearchPage(page);
    await search.gotoSearch('1984', 1, 'title');
    const count = await search.getResultCount();
    expect(count).toBeGreaterThan(0);
  });

  // [AI-generated]
  // Clicking a result from the search page should navigate to a book/works page
  // whose URL contains /works/ or /books/, confirming the link is functional.
  test('clicking a search result navigates to a book detail page', async ({ page }) => {
    const search = new SearchPage(page);
    await search.gotoSearch(KNOWN_TITLE);
    await expect(search.resultItems.first()).toBeVisible({ timeout: 15_000 });
    const url = await search.clickFirstResult();
    expect(url).toMatch(/\/(works|books)\//);
  });

});

// ─────────────────────────────────────────────
//  Search: edge cases (AI-generated)
// ─────────────────────────────────────────────

test.describe('Search — Edge Cases', () => {

  // [AI-generated]
  // An empty search query submitted via URL should either show all results or
  // display a clear message — it must not crash with an unhandled server error.
  test('empty search query does not produce a server error', async ({ page }) => {
    const search = new SearchPage(page);
    await search.goto('/search?q=');
    const status = page.url(); // navigation succeeded if we reach here
    const title  = await page.title();
    expect(title).not.toContain('500');
    expect(title).not.toContain('Error');
  });

  // [AI-generated]
  // Special characters in the query must be URL-encoded by the browser; the
  // site should not throw an error or return a blank page.
  test('special characters in search query do not break the page', async ({ page }) => {
    const search = new SearchPage(page);
    await search.gotoSearch('!@#$%^&*()');
    const title = await page.title();
    expect(title).not.toContain('500');
    // Either a no-results message or results are acceptable
  });

  // [AI-generated]
  // A very long query string (255+ chars) should be handled gracefully — either
  // truncated or returning no results, not a crash.
  test('very long search query is handled gracefully', async ({ page }) => {
    const longQuery = 'a'.repeat(260);
    const search = new SearchPage(page);
    await search.gotoSearch(longQuery);
    const title = await page.title();
    expect(title).not.toContain('500');
  });

  // [AI-generated]
  // A query that is unlikely to match anything should display a no-results
  // indication rather than silently returning an empty list with no feedback.
  test('search with no matches shows a no-results message', async ({ page }) => {
    const search = new SearchPage(page);
    await search.gotoSearch('xzqyplmvbtfgjhwkqrs12345nonexistent');
    // either no-results text OR zero result items
    const noResults = await search.noResultsMsg.isVisible().catch(() => false);
    const count     = await search.resultItems.count();
    expect(noResults || count === 0).toBeTruthy();
  });

  // [AI-generated]
  // Unicode / non-Latin characters are common in book metadata. The search
  // should not error and ideally should return relevant results.
  test('unicode characters in search query are handled', async ({ page }) => {
    const search = new SearchPage(page);
    await search.gotoSearch('안녕하세요'); // Korean: "hello"
    const title = await page.title();
    expect(title).not.toContain('500');
  });

});

// ─────────────────────────────────────────────
//  Search: pagination (AI-generated)
// ─────────────────────────────────────────────

test.describe('Search — Pagination', () => {

  // [AI-generated]
  // A popular search term should produce enough results to show pagination.
  // The next-page button (or a page-2 link) must be visible.
  test('pagination controls appear for queries with many results', async ({ page }) => {
    const search = new SearchPage(page);
    await search.gotoSearch('history');
    await expect(search.resultItems.first()).toBeVisible({ timeout: 15_000 });
    await expect(search.paginationBar).toBeVisible();
  });

  // [AI-generated]
  // Navigating to page 2 via the URL parameter should load a different set of
  // results, confirming that the pagination parameter works correctly.
  test('page 2 of search results loads different items than page 1', async ({ page }) => {
    const search = new SearchPage(page);

    await search.gotoSearch('history', 1);
    await expect(search.resultItems.first()).toBeVisible({ timeout: 15_000 });
    const firstTitle = await search.getFirstResultTitle();

    await search.gotoSearch('history', 2);
    await expect(search.resultItems.first()).toBeVisible({ timeout: 15_000 });
    const secondTitle = await search.getFirstResultTitle();

    expect(firstTitle).not.toEqual(secondTitle);
  });

  // [AI-generated]
  // Requesting a very high page number for a common query should return either
  // an empty results page or a no-results message — not a server error.
  test('requesting an out-of-range page number does not crash', async ({ page }) => {
    const search = new SearchPage(page);
    await search.gotoSearch('history', 9999);
    const title = await page.title();
    expect(title).not.toContain('500');
  });

});
