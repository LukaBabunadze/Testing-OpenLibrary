# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: book-detail.spec.js >> Book Detail — Valid Pages >> a valid work page loads with a visible title
- Location: tests/book-detail.spec.js:26:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('h1[itemprop="name"], h1.work-title, h1').first()
Expected: visible
Timeout: 15000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 15000ms
  - waiting for locator('h1[itemprop="name"], h1.work-title, h1').first()

```

```yaml
- text: "{\"status\": 429, \"message\": \"Too Many Requests. Consider using https://openlibrary.org/developers/dumps.\"}"
```