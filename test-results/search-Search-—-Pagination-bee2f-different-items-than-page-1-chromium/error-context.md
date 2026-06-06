# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: search.spec.js >> Search — Pagination >> page 2 of search results loads different items than page 1
- Location: tests/search.spec.js:166:3

# Error details

```
Error: page.goto: net::ERR_CONNECTION_RESET at https://openlibrary.org/search?q=history&page=1
Call log:
  - navigating to "https://openlibrary.org/search?q=history&page=1", waiting until "domcontentloaded"

```

# Test source

```ts
  1  | // pages/BasePage.js
  2  | // Base Page Object — shared selectors and helpers used by all page objects
  3  | 
  4  | class BasePage {
  5  |   constructor(page) {
  6  |     this.page = page;
  7  | 
  8  |     // Shared nav selectors present on every page
  9  |     this.searchInput    = page.locator('input[name="q"]');
  10 |     this.searchTypeSelect = page.locator('select[name="mode"]');
  11 |     this.searchButton   = page.locator('button[type="submit"], input[type="submit"]').first();
  12 |     this.navLogo        = page.locator('a.logo, a[href="/"]').first();
  13 |     this.navBrowseMenu  = page.locator('text=Browse Menu').first();
  14 |   }
  15 | 
  16 |   /** Navigate to any path under openlibrary.org */
  17 |   async goto(path = '/') {
> 18 |     await this.page.goto(path, { waitUntil: 'domcontentloaded' });
     |                     ^ Error: page.goto: net::ERR_CONNECTION_RESET at https://openlibrary.org/search?q=history&page=1
  19 |   }
  20 | 
  21 |   /** Get the current page <title> text */
  22 |   async getTitle() {
  23 |     return this.page.title();
  24 |   }
  25 | 
  26 |   /** Submit a search from any page */
  27 |   async search(query, type = 'all') {
  28 |     await this.searchInput.fill(query);
  29 |     if (type !== 'all') {
  30 |       await this.searchTypeSelect.selectOption(type);
  31 |     }
  32 |     await Promise.all([
  33 |       this.page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
  34 |       this.searchButton.click(),
  35 |     ]);
  36 |   }
  37 | }
  38 | 
  39 | module.exports = { BasePage };
  40 | 
```