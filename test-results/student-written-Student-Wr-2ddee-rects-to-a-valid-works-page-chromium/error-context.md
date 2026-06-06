# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: student-written.spec.js >> Student-Written: Edge Cases Found by Manual Exploration >> random book link redirects to a valid works page
- Location: tests/student-written.spec.js:199:3

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "/works/"
Received string:    "https://openlibrary.org/books/OL5549717M"
```

# Page snapshot

```yaml
- generic [ref=e2]: "{\"status\": 429, \"message\": \"Too Many Requests. Consider using https://openlibrary.org/developers/dumps.\"}"
```