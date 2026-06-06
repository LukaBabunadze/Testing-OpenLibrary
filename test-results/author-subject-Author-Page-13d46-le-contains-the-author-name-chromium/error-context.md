# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: author-subject.spec.js >> Author Pages >> author page <title> contains the author name
- Location: tests/author-subject.spec.js:48:3

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "austen"
Received string:    ""
```

# Page snapshot

```yaml
- generic [ref=e2]: "{\"status\": 429, \"message\": \"Too Many Requests. Consider using https://openlibrary.org/developers/dumps.\"}"
```