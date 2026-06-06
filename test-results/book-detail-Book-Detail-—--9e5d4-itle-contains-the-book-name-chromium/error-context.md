# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: book-detail.spec.js >> Book Detail — Valid Pages >> book page <title> contains the book name
- Location: tests/book-detail.spec.js:81:3

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "gatsby"
Received string:    ""
```

# Page snapshot

```yaml
- generic [ref=e2]: "{\"status\": 429, \"message\": \"Too Many Requests. Consider using https://openlibrary.org/developers/dumps.\"}"
```