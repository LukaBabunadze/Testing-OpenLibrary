# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: author-subject.spec.js >> Subject Pages >> subject page heading reflects the browsed subject
- Location: tests/author-subject.spec.js:98:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('h1, h2.subject-name').first()
Expected: visible
Timeout: 15000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 15000ms
  - waiting for locator('h1, h2.subject-name').first()

```

```yaml
- text: "{\"status\": 429, \"message\": \"Too Many Requests. Consider using https://openlibrary.org/developers/dumps.\"}"
```